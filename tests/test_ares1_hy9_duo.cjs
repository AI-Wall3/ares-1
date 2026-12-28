"use strict";

const assert = require("node:assert/strict");
const {fork} = require("node:child_process");
const {once} = require("node:events");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const roles = ["Deimos", "Phobos"];
const temporaryRoot = fs.realpathSync(os.tmpdir());
const directory = fs.mkdtempSync(path.join(temporaryRoot, "ares1-hy9-duo-"));
const workers = new Map();
const nodeScript = path.join(__dirname, "..", "ares1_hy9_duo_node.cjs");
let serial = 0;
let starts = 0;

function start(role) {
  const roleDirectory = path.join(directory, role);
  fs.mkdirSync(roleDirectory, {recursive: true});
  workers.set(role, fork(nodeScript, [role, roleDirectory], {stdio: ["ignore", "ignore", "inherit", "ipc"]}));
  starts++;
}

async function stop(role) {
  const child = workers.get(role);
  if (!child) return;
  workers.delete(role);
  if (child.exitCode !== null || child.signalCode !== null) return;
  const exited = once(child, "exit");
  child.kill();
  await exited;
}

function call(role, command, fields = {}) {
  const child = workers.get(role);
  const id = ++serial;
  return new Promise((resolve, reject) => {
    function cleanup() {
      clearTimeout(timeout);
      child.off("message", receive);
      child.off("exit", lost);
    }
    function receive(message) {
      if (message.id !== id) return;
      cleanup();
      if (message.error) reject(new Error(role + ": " + message.error));
      else resolve(message.body);
    }
    function lost() {
      cleanup();
      reject(new Error(role + " exited during " + command));
    }
    const timeout = setTimeout(lost, 5000);
    child.on("message", receive);
    child.on("exit", lost);
    child.send({id, command, ...fields}, error => {
      if (error) {
        cleanup();
        reject(error);
      }
    });
  });
}

async function both(command, fields = {}) {
  return Promise.all(roles.map(role => call(role, command, fields)));
}

async function accepted(callResult) {
  assert.equal((await callResult).accepted, true);
}

function expectAccepted(results) {
  assert.ok(results.every(result => result.accepted));
}

async function run() {
  const incident = "hab-a-01";
  start("Deimos");
  await accepted(call("Deimos", "observe", {incident}));
  const singleNode = await call("Deimos", "status");
  assert.equal(singleNode.minute, 0);
  assert.equal(singleNode.isolated, true);
  assert.equal(singleNode.phase, "isolated");

  start("Phobos");
  await accepted(call("Phobos", "observe", {incident}));
  const [deimos, phobos] = await both("status");
  assert.notEqual(deimos.pid, phobos.pid);
  assert.notEqual(deimos.publicKey, phobos.publicKey);
  await accepted(call("Deimos", "pin-peer", {peerKey: phobos.publicKey}));
  await accepted(call("Phobos", "pin-peer", {peerKey: deimos.publicKey}));

  expectAccepted(await both("advance", {minute: 29}));
  assert.ok((await both("earth-reply", {incident, revision: 2})).every(result => !result.accepted));
  expectAccepted(await both("advance", {minute: 30}));
  expectAccepted(await both("earth-reply", {incident, revision: 2}));
  expectAccepted(await both("advance", {minute: 48}));
  assert.ok((await both("status")).every(status => status.isolated && status.proposal === null));
  expectAccepted(await both("advance", {minute: 54}));
  const [releaseD, releaseP] = await both("status");
  assert.deepEqual(releaseD.proposal, releaseP.proposal);
  const proposal = releaseD.proposal;
  assert.equal(proposal.earthArrival, 54);

  const localPressure = {pressureTest: true};
  const localInspection = {inspection: true};
  assert.equal((await call("Phobos", "prepare", {proposal, evidence: localPressure})).accepted, false);
  assert.equal((await call("Deimos", "prepare", {proposal: {...proposal, revision: 1}, evidence: localPressure})).accepted, false);
  const {vote: voteD} = await call("Deimos", "prepare", {proposal, evidence: localPressure});
  assert.equal(voteD.signer, "Deimos");
  await stop("Phobos");
  assert.equal((await call("Deimos", "commit", {proposal, votes: [voteD]})).accepted, false);
  assert.equal((await call("Deimos", "status")).isolated, true);

  start("Phobos");
  const returned = await call("Phobos", "status");
  assert.equal(returned.publicKey, phobos.publicKey);
  assert.equal(returned.phase, "repair_authorized");
  assert.equal(returned.prepared, false);
  assert.deepEqual(returned.proposal, proposal);
  const {vote: voteP} = await call("Phobos", "prepare", {proposal, evidence: localInspection});
  assert.equal(voteP.signer, "Phobos");
  await stop("Phobos");
  start("Phobos");
  assert.equal((await call("Phobos", "status")).prepared, true);
  assert.deepEqual((await call("Phobos", "prepare", {proposal, evidence: localInspection})).vote, voteP);

  const votes = [voteD, voteP];
  const forged = {...voteP, signature: voteD.signature};
  assert.equal((await call("Deimos", "commit", {proposal, votes: [voteD, forged]})).accepted, false);
  assert.equal((await call("Deimos", "commit", {proposal, votes: [voteD, voteD]})).accepted, false);
  assert.equal((await call("Deimos", "status")).bookedKg, 0);

  assert.equal((await call("Phobos", "commit", {proposal, votes, receipt: voteD.signature})).accepted, false);
  const commit = await call("Deimos", "commit", {proposal, votes});
  assert.equal(commit.accepted, true);
  assert.ok(commit.receipt);
  assert.equal((await call("Phobos", "status")).isolated, true);
  const confirmation = {proposal, votes, receipt: commit.receipt};
  await accepted(call("Phobos", "commit", confirmation));
  assert.ok((await both("commit", confirmation)).every(result => result.accepted && result.duplicate));
  await Promise.all(roles.map(stop));
  roles.forEach(start);
  const reopened = await both("status");
  assert.ok(reopened.every(status => !status.isolated && status.phase === "resolved"));
  assert.deepEqual(reopened.map(status => status.bookedKg), [30, 0]);
  assert.ok((await both("commit", confirmation)).every(result => result.duplicate));
  assert.equal((await call("Deimos", "commit", confirmation)).receipt, commit.receipt);

  const nextIncident = "hab-a-02";
  expectAccepted(await both("observe", {incident: nextIncident}));
  expectAccepted(await both("advance", {minute: 84}));
  expectAccepted(await both("earth-reply", {incident: nextIncident, revision: 2}));
  expectAccepted(await both("advance", {minute: 108}));
  const currentProposal = (await call("Deimos", "status")).proposal;
  assert.equal(currentProposal.revision, proposal.revision);
  await accepted(call("Deimos", "prepare", {proposal: currentProposal, evidence: localPressure}));
  await accepted(call("Phobos", "prepare", {proposal: currentProposal, evidence: localInspection}));
  assert.ok((await both("commit", confirmation)).every(result => !result.accepted));
  assert.ok((await both("commit", {...confirmation, proposal: currentProposal})).every(result => !result.accepted));
  assert.ok((await both("status")).every(status => status.isolated));
  return {
    workerStarts: starts, simultaneousDistinctProcesses: true,
    localStopAtMin: 0, isolatedAt48Min: true, earliestEarthReplyMin: proposal.earthArrival,
    peerCrashBlocksCommit: true, localVoteSurvivesRestart: true, delayedCommitDelivered: true,
    rejected: ["early_earth_reply", "wrong_local_evidence", "stale_revision", "missing_peer",
      "mismatched_signature", "duplicate_signer", "unconfirmed_commit", "previous_incident"],
    duplicateCommitIdempotent: true, debitAfterBothAndRestartKg: reopened.map(status => status.bookedKg),
  };
}

async function main() {
  try {
    const summary = await run();
    if (process.argv[2] === "--evidence" && process.argv[3]) {
      fs.writeFileSync(process.argv[3], JSON.stringify(summary, null, 2) + "\n", "utf8");
    }
    console.log("PASS independent Duo processes, asynchronous commit, partition and durable replay", JSON.stringify(summary));
  } finally {
    await Promise.all(roles.map(stop));
    assert.equal(path.dirname(fs.realpathSync(directory)), temporaryRoot);
    assert.ok(path.basename(directory).startsWith("ares1-hy9-duo-"));
    fs.rmSync(directory, {recursive: true});
  }
}
main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});

