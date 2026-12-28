"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {createHash} = require("node:crypto");
const {createRequire} = require("node:module");

const [appArg, outArg, mode, seedArg, crewArg, solsArg] = process.argv.slice(2);
const app = path.resolve(appArg);
const out = path.resolve(outArg);
const fixture = path.join(app, "tests", "test_ares1_hy10.cjs");
const source = fs.readFileSync(fixture, "utf8");
const fixtureEnd = source.indexOf("\nconst outputDir =");
assert.ok(fixtureEnd > 0, "HY10 fixture layout has changed");
// Reuse HY10's offline UI fixture and load the shipped scripts from their original paths.
const load = new Function("require", "__dirname", source.slice(0, fixtureEnd) + "\nreturn load;")(
  createRequire(fixture), path.dirname(fixture)
);
const provenance = {
  sourceRoot: app,
  node: process.version,
  fixture: "Offline-DOM/VM aus HY10, tatsächliche UI-Handler und Simulationsschritte, Standard-Schrittweite bis 5 min",
  sha256: Object.fromEntries(fs.readdirSync(app).filter(file => /\.(js|html)$/.test(file))
    .concat("tests/test_ares1_hy10.cjs").map(file => [
      file, createHash("sha256").update(fs.readFileSync(path.join(app, file))).digest("hex")
    ]))
};

function enter(probe, fn, argument) {
  return probe("(" + fn.toString() + ")(" + JSON.stringify(argument) + ")");
}

function start(seed = 2026, crew = 6) {
  const probe = load();
  const actual = enter(probe, ({seed, crew}) => {
    $("popN").value = crew;
    $("seedN").value = seed;
    $("piano").checked = true;
    $("start").click();
    DUO.on = false;
    LABDEV.on = false;
    llm.on = 0;
    return {seed: window.probe("seed"), crew: A.length};
  }, {seed, crew});
  assert.deepEqual({...actual}, {seed, crew});
  return probe;
}

function advance(probe, minutes) {
  return enter(probe, minutes => hy9Advance(minutes), minutes);
}

function snapshot(probe) {
  return enter(probe, () => {
    const events = {};
    for (const event of HY8.events) events[event.type] = (events[event.type] || 0) + 1;
    return {
      sol, simMin, crew: A.length, deceased: dead, stocks: {...S},
      toolCoverage: A.filter(a => a.inv.tk === a.role && a.inv.t > TOOL_OK).length,
      morale: A.length ? A.reduce((sum, a) => sum + a.mo, 0) / A.length : null,
      power: HY9.gridState, events, missionLog: HY9.events.length,
      flight: HY8.flight, cargo: HY9.cargo,
      solarBuilt: INO.registry.filter(item => item.type === "solar" && item.source === "duo").length,
      isolation: HY9.isolation, crack: HY9.crack ? {...HY9.crack} : null, rng: rnd.state(),
    };
  });
}
function write(file, value) {
  fs.writeFileSync(path.join(out, file), JSON.stringify(value, null, 2) + "\n");
}
async function evidence(probe, basename) {
  const blob = enter(probe, () => {
    $("hy10Check").click();
    downloads.length = 0;
    $("hy10Json").click();
    return downloads[0].blob;
  });
  const result = JSON.parse(await blob.text());
  assert.equal(result.answers.length, 78);
  write(basename + "-antworten.json", result);
  return result;
}
const oneSol = 1479;
const reportProbe = (name, value) => console.log(name, JSON.stringify(value));

async function nominal(seed, crew, days) {
  const probe = start(seed, crew);
  const started = performance.now();
  const checkpoints = [snapshot(probe)];
  const last = days * oneSol + 1;
  for (const minute of [25 * oneSol + 1, 120 * oneSol + 1, last].filter((value, i, all) =>
    value <= last && all.indexOf(value) === i
  )) {
    await advance(probe, minute - checkpoints.at(-1).simMin);
    const current = snapshot(probe);
    checkpoints.push(current);
    if (!current.crew) break;
  }
  const elapsedMs = Math.round(performance.now() - started);
  const basename = "Langlauf-" + crew + "-Seed" + seed;
  const report = await evidence(probe, basename);
  const final = checkpoints.at(-1);
  write(basename + ".json", {provenance, mode, seed, crew, days, checkpoints, elapsedMs, reportCounts: report.counts});
  reportProbe(basename, {sol: final.sol, crew: final.crew, stocks: final.stocks,
    elapsedMs, deaths: final.deceased, tools: final.toolCoverage, morale: final.morale,
    clear: final.events.supply_day, flights: final.events.shuttle_launch || 0});
}

async function criticalPower() {
  const probe = start();
  enter(probe, () => $("hy9Storm").click());
  await advance(probe, 1);
  const minuteOne = enter(probe, () => ({last: {...HY9.last}, faults: {...HY9.faults}}));
  await advance(probe, 25 * oneSol - 1);
  const report = await evidence(probe, "Nminus1");
  const count3 = report.evidence.power.byReactorCount[3];
  return {minuteOne, count3, final: snapshot(probe), counts: report.counts,
    d25: report.answers.find(row => row.id === "D25")};
}

async function staleApproval() {
  const probe = start();
  enter(probe, () => $("hy9Crack").click());
  await advance(probe, 48);
  const at48 = snapshot(probe);
  const rejectOldRevision = enter(probe, () =>
    !Mission.approveRepair(HY9, simMin, HY9.crack.id, HY9.crack.revision - 1));
  enter(probe, () => $("hy9EarthReply").click());
  await advance(probe, 4);
  enter(probe, () => {
    Mission.applyFault(HY9, simMin, "power", 1, 3);
    Mission.applyFault(HY9, simMin, "process", 0, 3);
  });
  await advance(probe, 20);
  const before = snapshot(probe);
  const conditions = enter(probe, () => ({faults: {...HY9.faults}, last: HY9.last}));
  enter(probe, () => {
    $("hy9Pressure").checked = true;
    $("hy9Inspection").checked = true;
    $("hy9Reopen").click();
  });
  const after = snapshot(probe);
  await evidence(probe, "Erdantwort-Zustandswechsel");
  return {at48, rejectOldRevision, before, conditions, after};
}

async function compound() {
  const probe = start();
  enter(probe, () => {
    $("hy9Storm").click();
    $("hy9Trains").click();
    $("hy9Crack").click();
    Mission.applyFault(HY9, simMin, "power", 2, 10);
  });
  const checkpoints = [];
  for (const to of [2, 4, 6, 8, 12]) {
    const elapsed = snapshot(probe).simMin;
    await advance(probe, to * oneSol + 1 - elapsed);
    checkpoints.push(snapshot(probe));
    if (!checkpoints.at(-1).crew) break;
  }
  const report = await evidence(probe, "Kombinationsstoerfall");
  return {checkpoints, missionTotals: report.evidence.mission.totals,
    unappliedEarthCargo: report.evidence.mission.earthCargoUsed};
}

async function resume() {
  const a = start();
  const b = start();
  const c = start();
  await advance(c, 25 * oneSol + 1);
  await advance(a, 25 * oneSol + 1);
  const before = await evidence(a, "Fortsetzung-vor-Import");
  const save = enter(a, () => JSON.stringify(worldExport()));
  const importResult = enter(b, save => worldImport(JSON.parse(save)), save);
  assert.equal(importResult.ok, true);
  const after = await evidence(b, "Fortsetzung-nach-Import");
  const from = [snapshot(a), snapshot(b)];
  const auditSample = probe => enter(probe, () => A.map(agent => ({
    id: agent.id, x: agent.x, y: agent.y, job: agent.role, act: agent.act, health: agent.h,
    tool: agent.inv.tk, morale: agent.mo
  })));
  const immediateAgents = [auditSample(a), auditSample(b)];
  await Promise.all([advance(a, 5 * oneSol), advance(b, 5 * oneSol), advance(c, 5 * oneSol)]);
  const final = [snapshot(a), snapshot(b), snapshot(c)];
  const endAgents = [auditSample(a), auditSample(b), auditSample(c)];
  return {worldBytes: Buffer.byteLength(save), importResult, from, final,
    immediateAgentsSame: JSON.stringify(immediateAgents[0]) === JSON.stringify(immediateAgents[1]),
    continuedAgentsSame: JSON.stringify(endAgents[0]) === JSON.stringify(endAgents[1]),
    controlAgentsSame: JSON.stringify(endAgents[0]) === JSON.stringify(endAgents[2]),
    before: {runId: before.evidence.runId, curveSol: before.loadCurve?.sol, minute: before.evidence.power.startMinute},
    after: {runId: after.evidence.runId, curveSol: after.loadCurve?.sol ?? null, minute: after.evidence.power.startMinute}};
}

function workshop() {
  const probe = start();
  return enter(probe, () => {
    const [worker, target] = A;
    setRole(worker, "smith");
    target.act = "work";
    target.inv = {...target.inv, tk: target.role, t: 0};
    worker.inv = {...worker.inv, tk: "smith", t: 100};
    const materialBefore = S.ma;
    let requests = 0;
    for (let count = 0; count < 100; count++) if (residentQuestion(target, worker)) requests++;
    const queued = TOOL.mailbox.length;
    craft(worker, 60);
    craft(worker, 60);
    return {
      requests, queued, after: TOOL.mailbox.length, tool: target.inv.t,
      materialKg: materialBefore - S.ma, events: HY8.events.filter(event => event.type === "resident_question" || event.type === "local_tool"),
      flights: HY8.events.filter(event => event.type === "shuttle_launch").length, deliveries: DUO.deliveryCount
    };
  });
}

async function duo() {
  const probe = start();
  const flight = enter(probe, () => {const prior = hy8ApproveModule(); return {prior, flight: HY8.flight};});
  const result = await enter(probe, async () => {
    run = 1;
    pause = 0;
    DUO.on = true;
    DUO.next = 0;
    $("host").value = "http://127.0.0.1:11434";
    DUO.models = {A: "qwen2.5-coder:1.5b", B: "qwen2.5-coder:7b"};
    const audit = {id:"duo-druck-audit", kind: "audit", createdSol:sol, stage:0, options:duoOptions("audit"), dialog:[]};
    DUO.work = {assignedSol: sol, serial: 1, jobs: [audit]};
    for (let i = 0; i < 12; i++) {
      audit.retryAt = 0;
      await duoTick();
    }
    const outage = {attempts:audit.retries, stage:audit.stage, backoffMs:audit.retryAt - Date.now(),
      error: DUO.error, committed:DUO.deliveryCount, recordedFailures: HY8.events.filter(e => e.id === audit.id).length};
    const [storageName, storageSprite, storageWidth, storageHeight] = COL.builds.lager;
    const storageSite = COL.findSite(storageWidth, storageHeight, W, H, HY7.occupied(WORLD),
      LAYOUT.modules.find(m => m.id === "hab"));
    if (!storageSite) throw new Error("Kein Bauplatz für den Materiallager-Testaufbau");
    const storageId = "drucktest-lager";
    const storage = worldApi.upsert_module({id:storageId,n:storageName,...storageSite,
      c:BT.lager.c,generatorType:storageSprite,tier:1});
    if (!storage.ok) throw new Error(storage.err);
    INO.registry.push({id:storageId,type:"lager",name:storageName,openedSol:sol,source:"test"});
    refreshEconomy();
    S.ma = 300;
    const noDemand = hy8BuildBlock("solar");
    HY8.clearPowerSols = 3;
    dust.f = 1;
    const build = {id:"duo-druck-solar", kind:"build", createdSol: sol, stage:0, options:duoOptions("build"), dialog:[]};
    DUO.work = {assignedSol: sol, serial: 2, jobs: [build]};
    window.fetch = async (_, options) => {
      const request = JSON.parse(options.body);
      const choices = request.format.properties.choice.enum;
      const choice = choices.includes("question") ? "question" : choices.includes("solar") ? "solar" : choices[0];
      return {ok:true,json:async () => ({done:true,done_reason:"stop",model:request.model,
        message:{content:JSON.stringify({choice,text:"Deterministischer Testbeitrag"})}})};
    };
    for(let i=0;i<3;i++) await duoTick();
    const before = {stage:build.stage, receipt: build.receipt, delivered:DUO.deliveryCount, material:S.ma,
      eligible: hy8BuildBlock("solar")};
    // Isolate the approval order: keep qualified demand fixed and move the scenario clock to delivery readiness.
    if (build.stage !== 3 || !build.receipt || build.receipt.result) throw new Error(JSON.stringify(before));
    simMin = build.receipt.readyAt;
    sol = Math.floor(simMin / SOL) + 1;
    duoSettle();
    const afterSettlement = {stage:build.stage, result:build.result, delivered:DUO.deliveryCount, material:S.ma};
    pause=0;
    DUO.work.assignedSol=sol;
    await duoTick();
    const final = {stage:build.stage, review:build.review, outcome:build.outcome,
      placed: LAYOUT.modules.some(m => m.id === build.receipt?.id), delivered:DUO.deliveryCount,
      lastBuild: HY8.lastBuild.solar ?? null};
    const repeatImmediately = hy8BuildBlock("solar");
    return {outage,noDemand,before,afterSettlement,final,repeatImmediately,
      flight:HY8.flight, storageCapacityKg:cap("ma"),
      phases:HY8.events.filter(e=>e.type === "duo_phase" && e.id===build.id)};
  });
  await evidence(probe, "Duo-Solar-Offline");
  return {earlyResearch: flight, ...result};
}

async function shuttle() {
  const research = start();
  const early = enter(research, () => hy8ApproveModule());
  await advance(research, 2 * oneSol + 1);
  enter(research, () => $("rqDust").click());
  const experiment = enter(research, () => RESEARCH.experiment);
  await advance(research, 3 * oneSol);
  const qualified = enter(research, () => hy8ApproveModule());
  await advance(research, 24);
  enter(research, () => $("hy9EarthCargo").click());
  await advance(research, 24);
  const dispatched = snapshot(research);
  if (dispatched.flight) {
    await advance(research, (dispatched.flight.arrivalSol - dispatched.sol) * oneSol + 1);
  }
  const arrival = snapshot(research);
  const installed = enter(research, () => hy8InstallModule());
  const trace = enter(research, () => HY8.events.filter(event =>
    event.type === "research_approved" || event.type.startsWith("shuttle_")));
  await evidence(research, "Erdflug-Forschungsmodul");

  const emergency = start();
  const artificiallyRepeated = enter(emergency, () => {
    for (const fraction of [.35, .34, .33, .32]) {
      S.o2 = cap("o2") * fraction;
      hy8Logistics();
    }
    return {simMin, sol, decline: HY8.decline.o2, approval: HY9.cargo,
      candidate: HY8.cargoCandidate, log: HY8.events.filter(e => e.type === "supply_day")};
  });
  return {early, experiment, qualified, dispatched, arrival, installed, trace, artificiallyRepeated};
}

async function faults(only) {
  const cases = {criticalPower, staleApproval, compound, resume, workshop, duo, shuttle};
  const selected = Object.entries(cases).filter(([name]) => only.length === 0 || only.includes(name));
  assert.ok(selected.length > 0, "No known fault case selected");
  const settled = await Promise.allSettled(selected.map(async ([name, execute]) => {
    const startTime = performance.now();
    const result = await execute();
    write(name + ".json", {provenance, elapsedMs: Math.round(performance.now() - startTime), ...result});
    console.log("Messdaten gespeichert", name);
  }));
  settled.forEach((result, index) => {
    if (result.status === "rejected") console.error(selected[index][0], result.reason);
  });
  if (settled.some(result => result.status === "rejected")) process.exitCode = 1;
}
fs.mkdirSync(out, {recursive: true});
assert.ok(["nominal","faults"].includes(mode), "Mode must be nominal or faults");
const task = mode === "faults" ? faults([seedArg, crewArg, solsArg].filter(Boolean))
  : nominal(Number(seedArg), Number(crewArg), Number(solsArg));
task.catch(error => {console.error(error); process.exitCode = 1;});

