"use strict";

const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const mission = require("./ares1_hy9_mission.js");

const [role, directory] = process.argv.slice(2);
const roles = ["Deimos", "Phobos"];
assert.ok(roles.includes(role) && path.isAbsolute(directory) && process.send);

const seed = 2026;
const crew = 6;
const localFile = path.join(directory, "state.json");
const keyFile = path.join(directory, "private.pem");
const temporaryFile = path.join(directory, "state.next");
const ownEvidence = role === "Deimos" ? "pressureTest" : "inspection";
const receiptDomain = "ares1-hy9-committed/1";

if (!fs.existsSync(keyFile)) {
  assert.ok(!fs.existsSync(localFile), "Missing identity key for existing local state");
  const pair = crypto.generateKeyPairSync("ed25519");
  fs.writeFileSync(keyFile, pair.privateKey.export({type: "pkcs8", format: "pem"}), {
    flag: "wx", mode: 0o600, flush: true,
  });
}
const signingKey = crypto.createPrivateKey(fs.readFileSync(keyFile));
const publicKey = crypto.createPublicKey(signingKey).export({type: "spki", format: "pem"});
let local = {
  role, publicKey, peerKey: null, incident: null, vote: null, committed: false, bookedKg: 0,
  mission: mission.create(seed, crew, 0, "duo-process-demo"),
};
if (fs.existsSync(localFile)) {
  local = JSON.parse(fs.readFileSync(localFile, "utf8"));
  assert.equal(local.role, role);
  assert.equal(local.publicKey, publicKey);
  local.mission = mission.restore(local.mission, seed, crew, local.mission.minute);
}

function persist(next) {
  fs.writeFileSync(temporaryFile, JSON.stringify(next), {encoding: "utf8", flush: true});
  fs.renameSync(temporaryFile, localFile);
  local = next;
}

function repairProposal(state) {
  const crack = state.mission.crack;
  if (!["repair_authorized", "resolved"].includes(crack?.phase)) return null;
  return {action: "reopen", incident: state.incident, openedAt: crack.openedAt,
    revision: crack.revision, earthArrival: crack.returnAt, materialKg: 30};
}

function sameProposal(candidate, state) {
  const expected = repairProposal(state);
  return Boolean(candidate && expected && Object.keys(candidate).length === Object.keys(expected).length &&
    Object.entries(expected).every(([key, value]) => Object.hasOwn(candidate, key) && candidate[key] === value));
}

function signedBytes(proposal, signer, domain = "ares1-hy9-reopen/1") {
  return Buffer.from(JSON.stringify([domain, signer, proposal.action,
    proposal.incident, proposal.openedAt, proposal.revision, proposal.earthArrival, proposal.materialKg]));
}

function validSignature(bytes, key, signature) {
  return typeof signature === "string" && /^[A-Za-z0-9+/]{86}==$/.test(signature) &&
    crypto.verify(null, bytes, key, Buffer.from(signature, "base64"));
}

function certificateAccepted(proposal, votes) {
  if (!local.peerKey || !Array.isArray(votes) || votes.length !== roles.length) return false;
  return roles.every(signer => {
    const vote = votes.find(item => item?.signer === signer);
    const key = signer === role ? publicKey : local.peerKey;
    return validSignature(signedBytes(proposal, signer), key, vote?.signature);
  });
}

function commitResult(proposal, duplicate) {
  if (role === "Phobos") return {accepted: true, duplicate};
  const receipt = crypto.sign(null, signedBytes(proposal, "Deimos", receiptDomain), signingKey).toString("base64");
  return {accepted: true, duplicate, receipt};
}

function transition(message) {
  const {command, incident, peerKey, minute, proposal, evidence, votes} = message;
  if (command === "status") {
    return {role, pid: process.pid, publicKey, minute: local.mission.minute, incident: local.incident,
      isolated: local.mission.isolation, phase: local.mission.crack?.phase ?? null,
      prepared: Boolean(local.vote), bookedKg: local.bookedKg, proposal: repairProposal(local)};
  }

  const next = structuredClone(local);
  const state = next.mission;
  switch (command) {
    case "pin-peer": {
      if (typeof peerKey !== "string" || peerKey.length > 200 || peerKey === publicKey) return {accepted: false};
      const pinned = crypto.createPublicKey(peerKey);
      if (pinned.asymmetricKeyType !== "ed25519" ||
          pinned.export({type: "spki", format: "pem"}) !== peerKey ||
          (next.peerKey && next.peerKey !== peerKey)) return {accepted: false};
      next.peerKey = peerKey;
      break;
    }
    case "observe":
      if (typeof incident !== "string" || !/^[A-Za-z0-9_-]{1,48}$/.test(incident) ||
          incident === next.incident || !mission.startCrack(state, state.minute)) return {accepted: false};
      next.incident = incident;
      next.vote = null;
      next.committed = false;
      break;
    case "advance":
      if (!Number.isSafeInteger(minute) || minute < state.minute) return {accepted: false};
      mission.tick(state, minute);
      break;
    case "earth-reply":
      if (incident !== next.incident ||
          !mission.approveRepair(state, state.minute, state.crack?.id, message.revision)) return {accepted: false};
      break;
    case "prepare": {
      if (!next.peerKey || !sameProposal(proposal, next) || evidence?.[ownEvidence] !== true) return {accepted: false};
      if (next.vote) return {accepted: true, vote: next.vote};
      next.vote = {signer: role, signature: crypto.sign(null, signedBytes(proposal, role), signingKey).toString("base64")};
      persist(next);
      return {accepted: true, vote: next.vote};
    }
    case "commit": {
      if (!next.vote || !sameProposal(proposal, next) || !certificateAccepted(proposal, votes)) return {accepted: false};
      if (role === "Phobos" && !validSignature(signedBytes(proposal, "Deimos", receiptDomain), next.peerKey, message.receipt)) {
        return {accepted: false};
      }
      if (next.committed) return commitResult(proposal, true);
      if (!mission.verifyRepair(state, state.minute, state.crack.id, true, true, proposal.materialKg)) return {accepted: false};
      if (role === "Deimos") next.bookedKg += proposal.materialKg;
      next.committed = true;
      persist(next);
      return commitResult(proposal, false);
    }
    default:
      return {accepted: false};
  }
  persist(next);
  return {accepted: true};
}

process.on("message", message => {
  try {
    process.send({id: message.id, body: transition(message)});
  } catch (error) {
    process.send({id: message.id, error: error.message, role});
  }
});

