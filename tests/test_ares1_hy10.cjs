const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function load(loopback = false) {
  const noop = () => {};
  const elements = new Map();
  const storage = new Map();
  const downloads = [];
  const drawing = new Proxy({}, {
    get(target, key) {
      if (key === "measureText") return () => ({width: 8});
      if (String(key).startsWith("create")) return () => ({addColorStop: noop, setTransform: noop});
      return target[key] ?? noop;
    },
  });
  const element = () => ({
    value: "", checked: false, style: {setProperty: noop}, dataset: {}, children: [],
    classList: {add: noop, remove: noop, toggle: noop},
    clientWidth: 1000, clientHeight: 700,
    getContext: () => drawing, addEventListener: noop, setAttribute: noop,
    replaceChildren(...nodes) { this.children = nodes; }, querySelectorAll: () => [], append: noop, appendChild: noop, prepend: noop,
    getBoundingClientRect: () => ({width: 1000, height: 700}),
    click() {
      if (this.download) downloads.push({name: this.download, blob: this.href});
      else if (!this.disabled) return this.onclick?.({target: this});
    },
  });
  const document = {
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, element());
      return elements.get(id);
    },
    querySelectorAll: () => [], documentElement: element(), createElement: element,
    addEventListener: noop,
  };
  const ctx = vm.createContext({
    document, location: {protocol: "file:"},
    localStorage: {getItem: k => storage.get(k) ?? null, setItem: (k,v) => storage.set(k,v), removeItem: k => storage.delete(k)},
    Image: class {}, ResizeObserver: class {observe() {}}, requestAnimationFrame: noop,
    fetch(url, options) {
      if (String(url).startsWith("./mars_citizen_sprites.json") || String(url) === "mars_citizen_sprites.json") {
        return Promise.resolve(new Response(fs.readFileSync(path.join(__dirname, "..", "mars_citizen_sprites.json"))));
      }
      if (loopback && new URL(url).origin === "http://127.0.0.1:11434") return fetch(url, options);
      return Promise.reject(new Error("offline test"));
    },
    performance, console, setTimeout, clearTimeout, AbortController, AbortSignal, structuredClone,
    Blob, URL: {createObjectURL: blob => blob}, downloads,
    addEventListener: noop, setInterval: noop, devicePixelRatio: 1, assert,
  });
  ctx.window = ctx;
  for (const file of ["mars_asset_generator.js", "ares1_hy6_colony.js", "ares1_hy7_map.js", "ares1_hy9_mission.js", "ares1_hy10_catalogue.js", "ares1_hy10_questions.js", "ares1_labor_hy10.js"]) {
    let source = fs.readFileSync(path.join(__dirname, "..", file), "utf8");
    if (file.startsWith("ares1_labor")) {
      const end = source.lastIndexOf("})();");
      source = source.slice(0, end) + "\nwindow.probe = source => eval(source);\n" + source.slice(end);
    }
    vm.runInContext(source, ctx, {filename: file});
  }
  return ctx.probe;
}

const outputDir = process.argv[2] ? path.resolve(process.argv[2]) : null;
const row = (report, id) => report.answers.find(answer => answer.id === id);
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-6,
  `Expected ${expected}, got ${actual}`);

function startLab(probe) {
  probe(`
    $("referenceCrew").click(); $("seedN").value=2026; $("piano").checked=true;
    $("start").click(); DUO.on=false; LABDEV.on=false; llm.on=0;
    assert.equal(A.length,6);
  `);
}

async function exportReport(probe, basename) {
  const {items, preview} = probe(`(() => {
    const snapshot=JSON.stringify([simMin,S,HY8,HY9]);
    $("hy10Check").click();
    assert.equal(JSON.stringify([simMin,S,HY8,HY9]),snapshot);
    assert.equal($("hy10Questions").open,true);
    downloads.length=0; $("hy10Json").click(); $("hy10Markdown").click();
    return {items:[...downloads],preview:$("hy10Preview").textContent};
  })()`);
  assert.equal(items.length, 2);
  assert.match(items[0].name, /^ares1_hy10_fragen_seed2026_sol\d+_min\d+\.json$/);
  const [json, md] = await Promise.all(items.map(item => item.blob.text()));
  const report = JSON.parse(json);
  assert.equal(md, preview);
  assert.equal(report.product, "ARES-1 HY10");
  assert.match(report.evidence.runId, /^hy10-/);
  assert.equal(report.answers.length, 78);
  assert.equal(new Set(report.answers.map(answer => answer.id)).size, 78);
  assert.equal(report.answers.filter(answer => answer.derived).length, 13);
  for (const [status, count] of Object.entries(report.counts)) {
    assert.equal(report.answers.filter(answer => answer.status === status).length, count);
  }
  for (const answer of report.answers) {
    assert.ok(answer.answer && answer.specification && answer.evidence && answer.risk, answer.id);
    assert.ok(md.includes("## " + answer.id + " · "), answer.id);
  }
  assert.equal(row(report, "A6").status, "teilbelegt");
  assert.ok(report.evidence.radiation.every(g => g.allow === false && g.gcrMin === null && g.neutron === null));
  if (outputDir && basename) {
    fs.mkdirSync(outputDir, {recursive: true});
    fs.writeFileSync(path.join(outputDir, basename + ".json"), json);
    fs.writeFileSync(path.join(outputDir, basename + ".md"), md);
  }
  return report;
}

async function verifyReports() {
  const baseline = load();
  startLab(baseline);
  const empty = await exportReport(baseline);
  assert.equal(empty.counts.laufbelegt, 0);
  assert.equal(row(empty, "E35").status, "nachweis_erforderlich");
  assert.equal(row(empty, "D24").status, "nachweis_erforderlich");
  assert.equal(empty.loadCurve, null);
  await baseline(`(async () => {await $("hy9Sol").click(); await $("hy9Sol").click();})()`);
  const nominal = await exportReport(baseline, "Referenzlauf-seed2026");
  assert.equal(row(nominal, "D24").status, "laufbelegt");
  const curve = nominal.loadCurve;
  assert.equal(curve.sol, 2);
  assert.equal(curve.minutes, 1479);
  assert.equal(curve.slots.length, 25);
  assert.equal(curve.slots.at(-1).minutes, 39);
  const day = nominal.evidence.mission.days.find(entry => entry.sol === curve.sol);
  for (const [series, key] of [["habitat", "habitat"], ["oxygen", "electrolysis"], ["ice", "icePump"],
    ["recovery", "recovery"], ["farm", "farm"], ["civic", "civic"],
    ["excavation", "excavation"], ["printing", "printing"]]) {
    close(curve.slots.reduce((sum, slot) => sum + slot.loadKWh[series], 0), day.elapsedKWh[key]);
  }
  assert.equal(nominal.evidence.remainingCrew, 6);
  assert.equal(nominal.evidence.deaths, 0);
  const rerestored = baseline(`worldImport(JSON.parse(JSON.stringify(worldExport()))).ok`);
  assert.equal(rerestored, true);
  assert.equal(baseline(`$("hy10Questions").hidden`), true);
  const imported = await exportReport(baseline);
  assert.equal(imported.evidence.origin, "Weltimport");
  assert.equal(imported.evidence.runId, nominal.evidence.runId);
  assert.equal(imported.evidence.power.startMinute, imported.evidence.minute);
  assert.equal(imported.loadCurve, null);
  console.log("PASS Katalog, Beobachtungsgrenzen, UI-Exporte und Lastkurve gegen die Sol-Bilanz", nominal.counts);

  const fault = load();
  startLab(fault);
  await fault(`(async () => {
    $("hy9Crack").click();
    await $("hy9Minute24").click(); await $("hy9Minute24").click();
    assert.equal(simMin-HY9.crack.openedAt,48);
    assert.equal(HY9.isolation,true);
    assert.equal($("hy9Reopen").disabled,true);
  })()`);
  const waiting = await exportReport(fault);
  assert.equal(row(waiting, "E35").status, "laufbelegt");
  assert.match(row(waiting, "E35").specification, /Bis t\+48 min bleibt das Segment gesperrt/);
  await fault(`(async () => {
    assert.equal(Mission.approveRepair(HY9,simMin,HY9.crack.id,HY9.crack.revision-1),false);
    $("hy9EarthReply").click(); await $("hy9Minute24").click();
    const before=S.ma;
    $("hy9Pressure").checked=true; $("hy9Reopen").click();
    assert.equal(HY9.isolation,true); assert.equal(S.ma,before);
    $("hy9Inspection").checked=true; $("hy9Reopen").click();
    assert.equal(HY9.isolation,false); assert.equal(S.ma,before-30);
    $("hy9Zone").click();
    $("hy9Storm").click(); $("hy9Bio").click();
    await $("hy9Sols25").click(); await $("hy9Sols25").click();
    for(let i=0;i<4;i++) await $("hy9Sol").click();
    assert.notEqual(HY9.bio.alertAt,null);
    assert.equal(Mission.bioAction(HY9,simMin,"Deimos","hold_isolate"),false);
    $("hy9BioStop").click(); assert.equal(HY9.bio.running,false);
  })()`);
  const disturbed = await exportReport(fault, "Stoerfalllauf-seed2026");
  const run = disturbed.evidence;
  const nMinusOne = run.power.byReactorCount[3];
  assert.equal(nMinusOne.minutes, 25 * 1479);
  assert.equal(nMinusOne.criticalShortKWh, 0);
  assert.ok(nMinusOne.civicShortKWh > 0);
  assert.ok(nMinusOne.loadKWh.ice > 0);
  assert.ok(Object.values(nMinusOne.unmetKg).every(value => value < 1e-8));
  assert.equal(run.remainingCrew, 6);
  assert.equal(run.deaths, 0);
  assert.equal(run.flight, null);
  assert.equal(run.mission.earthCargoUsed, 0);
  assert.equal(row(disturbed, "D25").status, "laufbelegt");
  assert.match(row(disturbed, "E35").specification, /t\+72 min/);
  assert.equal(row(disturbed, "E42").status, "teilbelegt");
  assert.equal(row(disturbed, "E43").status, "laufbelegt");
  assert.equal(row(disturbed, "B16").status, "teilbelegt");
  assert.match(row(disturbed, "G54").specification, /0 Freigaben bei 1/);
  assert.equal(row(disturbed, "G57").status, "teilbelegt");
  assert.match(row(disturbed, "G57").specification, /nach 54 Sols/);
  for (const request of run.logistics.filter(event => event.type === "resident_question")) {
    assert.ok(["tool_wear", "module_fault", "supply_critical"].includes(request.kind));
    assert.ok(["smith", "fab", "gov"].includes(request.recipientRole));
    assert.ok(["work", "fetch"].includes(request.task));
  }
  assert.ok(run.logistics.some(event => event.type === "resident_question"));
  assert.equal(run.policy.solarDuoCount, 0);
  assert.ok(run.policy.solarBlock);
  console.log("PASS Habitat-Riss, N−1 mit Staub, Zonengrenze, Bewohnerlog und Bioreaktor", disturbed.counts);

  const workshop = load();
  startLab(workshop);
  workshop(`{
    const [worker,target]=A;
    setRole(worker,"smith");
    target.act="work";
    target.inv={...target.inv,tk:target.role,t:0};
    worker.inv={...worker.inv,tk:"smith",t:100};
    const materialBefore=S.ma;
    assert.ok(materialBefore>=6);
    assert.equal(residentQuestion(target,worker).kind,"tool_wear");
    assert.equal(residentQuestion(target,worker),null);
    assert.equal(TOOL.mailbox.length,1);
    craft(worker,60);
    assert.equal(S.ma,materialBefore);
    craft(worker,60);
    assert.equal(TOOL.mailbox.length,0);
    assert.equal(target.inv.t,100);
    assert.equal(S.ma,materialBefore-6);
  }`);
  const crafted = await exportReport(workshop, "Werkstattprobe-seed2026");
  const tools = crafted.evidence.logistics.filter(event => event.type === "local_tool");
  assert.equal(tools.length, 1);
  assert.equal(tools[0].workerRole, "smith");
  assert.equal(crafted.evidence.policy.solarDuoCount, 0);
  assert.equal(crafted.evidence.mission.earthCargoUsed, 0);
  console.log("PASS Gezielter Werkzeugverschleiß, lokale Fertigung, keine doppelte Anfrage", crafted.counts);

  const shortfall = load();
  startLab(shortfall);
  await shortfall(`(async () => {
    $("hy9Trains").click(); for(let i=0;i<7;i++) await $("hy9Sol").click();
  })()`);
  const failed = await exportReport(shortfall, "Prozessausfall-seed2026");
  assert.ok(Object.values(failed.evidence.mission.totals.unmetKg).every(value => value > 0));
  assert.equal(failed.evidence.mission.gridState, "critical");
  assert.equal(failed.evidence.flight, null);
  assert.equal(failed.evidence.mission.earthCargoUsed, 0);
  assert.match(row(failed, "F51").specification, /critical/);
  console.log("PASS Prozessausfall wird als Versorgungslücke berichtet", failed.counts);
}

async function verifyLocalDuo() {
  const live = load(true);
  startLab(live);
  const result = await live(`(async () => {
    pause=0; DUO.on=true; DUO.next=0;
    $("host").value="http://127.0.0.1:11434";
    DUO.models={A:"qwen2.5-coder:1.5b",B:"qwen2.5-coder:7b"};
    const job={id:"duo-1",kind:"audit",createdSol:sol,stage:0,options:duoOptions("audit"),dialog:[]};
    DUO.work={assignedSol:sol,serial:1,jobs:[job]};
    for(let i=0;i<4&&job.stage<4&&!DUO.error;i++) await duoTick();
    pause=1;
    return {stage:job.stage,error:DUO.error,result:job.result};
  })()`);
  assert.equal(result.error, "");
  assert.equal(result.stage, 4);
  assert.equal(result.result.ok, true);
  const report = await exportReport(live, "Duo-Modelllauf-seed2026");
  assert.equal(report.evidence.logistics.filter(event => event.type === "duo_phase").length, 4);
  assert.equal(row(report, "H61").status, "teilbelegt");
  console.log("PASS Zwei lokale Modelle, vier protokollierte Duo-Turns", report.counts);
}

const task = process.argv.includes("--ollama") ? verifyLocalDuo : verifyReports;
task().catch(error => { console.error(error); process.exitCode = 1; });


