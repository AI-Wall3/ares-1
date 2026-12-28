(function (root) {
"use strict";

// All rates are identified sandbox inputs. No habitat or planetary certification is inferred.
const SOL = 1479;
const BASE_CREW = 6;
const WATER_PER_OXYGEN = 36.03 / 32.00;
const NEED = Object.freeze({o2: 0.84, wa: 3, fo: 0.75});
const ENERGY = Object.freeze({ice: 1.7, recovery: 0.2, o2: 6, fo: 25});
const GEOMETRY = Object.freeze([
  {id: "regolith", coverM: 3, densityKgM3: 1600, columnGcm2: 480},
  {id: "basalt-tube", coverM: 5, densityKgM3: 2850, columnGcm2: 1425}
]);
const MAX_EVENTS = 350;
const LOADS = ["habitat", "recovery", "ice", "oxygen", "farm", "civic", "excavation", "printing"];
const VERSION = 1;

function event(state, minute, type, details = {}) {
  const entry = {seq: ++state.seq, minute, type, ...details};
  state.events.push(entry);
  if (state.events.length > MAX_EVENTS) state.events.shift();
  return entry;
}

function create(seed, crew, minute, origin = "predeployed") {
  const scale = crew / BASE_CREW;
  const state = {
    version: VERSION, seed, crew, origin, startedAt: minute, minute, scale, seq: 0, events: [],
    reserves: {
      ice: (crew * NEED.o2 * WATER_PER_OXYGEN + crew * NEED.wa * 0.08) * 730,
      feed: crew * NEED.fo * 730,
      grey: 0,
      batteryKWh: 48 * scale * 0.5
    },
    totals: {
      hours: 0, crewSols: 0, reactorKWh: 0, solarKWh: 0, curtailedKWh: 0, batteryLossKWh: 0, criticalShortKWh: 0, civicShortKWh: 0,
      heatProxyHours: 0, ice: 0, waterRecovered: 0, greyDiscarded: 0, o2: 0, h2: 0,
      food: 0, waterToElectrolysis: 0, loadKWh: Object.fromEntries(LOADS.map(k => [k, 0])),
      waterConsumed: 0, o2Consumed: 0, foodConsumed: 0, unmetKg: {wa: 0, o2: 0, fo: 0},
      maxEnergyResidualKWh: 0, maxWaterResidualKg: 0, maxOxygenResidualKg: 0, maxFoodResidualKg: 0
    },
    days: [], last: null, gridState: "normal", faults: {dust: null, power: null, process: null},
    crack: null, isolation: false, delayMin: 24, cargo: null, earthCargoUsed: 0,
    bio: {running: false, production: 1, baseline: 1, belowThreshold: 0, lastSample: null, alertAt: null, authority: "Bio-Controller", safetyCredit: 0},
    zone: {cleanRoute: true, contaminated: false, last: null}
  };
  event(state, minute, "mission_opened", {seed, designCrew: crew, origin});
  return state;
}

function restore(snapshot, seed, crew, minute) {
  if (!snapshot) return create(seed, crew, minute, "legacy-retrofit");
  const valid = value => Number.isFinite(value) && value >= 0;
  const validDelay = value => Number.isInteger(value) && value >= 4 && value <= 24;
  if (snapshot.version !== VERSION || snapshot.seed !== seed || snapshot.minute !== minute ||
      !Number.isInteger(snapshot.crew) || snapshot.crew !== crew || snapshot.scale !== crew / BASE_CREW ||
      typeof snapshot.isolation !== "boolean" || !validDelay(snapshot.delayMin) ||
      !Number.isInteger(snapshot.seq) || !Array.isArray(snapshot.events) ||
      !Array.isArray(snapshot.days) || !snapshot.faults || !snapshot.bio || !snapshot.zone ||
      !["ice", "feed", "grey", "batteryKWh"].every(k => valid(snapshot.reserves?.[k])) ||
      snapshot.reserves.batteryKWh > 48 * snapshot.scale ||
      !LOADS.every(k => valid(snapshot.totals?.loadKWh?.[k])) ||
      !["wa", "o2", "fo"].every(k => valid(snapshot.totals?.unmetKg?.[k])) ||
      Object.values(create(seed, crew, minute).totals).length !== Object.keys(snapshot.totals).length ||
      !Object.values(snapshot.totals).every(v => typeof v === "object" || valid(v))) {
    throw new Error("HY9-Missionszustand ist unvollständig oder ungültig");
  }
  const state = structuredClone(snapshot);
  // A queued instruction is an authorization artifact. Reload preserves its ID,
  // bound case and simulated delivery time, while a legacy save has no HY9 queue.
  const crack = state.crack;
  const phases = ["isolated", "await_earth", "returning", "repair_authorized", "resolved"];
  const phase = phases.indexOf(crack?.phase);
  const isolated = phase >= 0 && phase < 4;
  const invalidCrack = crack && (phase < 0 || !Number.isInteger(crack.id) || crack.id < 1 || crack.id > state.seq ||
      !valid(crack.openedAt) || crack.openedAt > minute || !validDelay(crack.delayMin) ||
      crack.verifyAt !== crack.openedAt + 6 || (phase === 0) !== (minute < crack.verifyAt) ||
      crack.revision !== (phase > 0 ? 2 : 1) ||
      (phase > 0 && crack.earthAt !== crack.verifyAt + crack.delayMin) ||
      (phase >= 2 && (!valid(crack.returnAt) || crack.returnAt < crack.earthAt + crack.delayMin ||
        (phase === 2) !== (minute < crack.returnAt))));
  if (invalidCrack || isolated !== state.isolation) {
    throw new Error("HY9-Rissalarm ist ungültig");
  }
  return state;
}

function startCrack(state, minute) {
  if (state.isolation) return false;
  const id = state.seq + 1;
  state.crack = {id, revision: 1, openedAt: minute, verifyAt: minute + 6, delayMin: state.delayMin, phase: "isolated"};
  state.isolation = true;
  event(state, minute, "segment_isolated", {id, actor: "Deimos", rover: "stopped", action: "close_section_and_reroute"});
  return true;
}

function approveRepair(state, minute, id, revision) {
  const crack = state.crack;
  if (crack?.phase !== "await_earth" || id !== crack.id || revision !== crack.revision || minute < crack.earthAt) {
    event(state, minute, "earth_reply_rejected", {id, revision, reason: "case_revision_or_time"});
    return false;
  }
  crack.returnAt = minute + crack.delayMin;
  crack.phase = "returning";
  event(state, minute, "earth_reply_sent", {id, revision, returnAt: crack.returnAt});
  return true;
}

function verifyRepair(state, minute, id, pressureTest, inspection, materialKg) {
  const crack = state.crack;
  if (crack?.phase !== "repair_authorized" || id !== crack.id ||
      pressureTest !== true || inspection !== true || materialKg !== 30) return false;
  crack.phase = "resolved";
  state.isolation = false;
  event(state, minute, "section_reopened", {id, actor: "Deimos + Phobos", pressureTest, inspection, materialKg});
  return true;
}

function applyFault(state, minute, kind, value, durationSols) {
  const choices = {dust: [0.08, 0.3], power: [0, 1, 2, 3], process: [0, 1, 2]};
  if (!choices[kind]?.includes(value) || ![3, 10, 25].includes(durationSols)) return false;
  const until = minute + durationSols * SOL;
  state.faults[kind] = {value, until};
  event(state, minute, "fault_injected", {kind, value, until});
  return true;
}

function visit(state, minute, {actor, zone, task, segregated = false, verified = false}) {
  const standardZone = ["secured_base", "mapped_utility"].includes(zone);
  const allowlisted = {
    "Regolith-Bagger": ["regolith_move"],
    "Eisbohrer": ["ice_contact", "survey"],
    "Distanzrover": ["survey"]
  };
  const recognized = Object.hasOwn(allowlisted, actor) && allowlisted[actor].includes(task);
  const isolatedContact = zone === "ice_analog" && actor === "Eisbohrer" &&
    task === "ice_contact" && segregated && verified && state.zone.cleanRoute && !state.zone.contaminated;
  const returningDrill = actor === "Eisbohrer" && state.zone.contaminated;
  const allowed = recognized && (isolatedContact ||
    standardZone && !returningDrill && (task === "survey" || task === "regolith_move") ||
    zone === "unclassified" && actor === "Distanzrover" && task === "survey");
  if (allowed && isolatedContact) {
    state.zone.cleanRoute = false;
    state.zone.contaminated = true;
  }
  state.zone.last = {actor, zone, task, allowed};
  event(state, minute, allowed ? "access_allowed" : "access_denied", state.zone.last);
  return allowed;
}

function startBio(state, minute) {
  if (state.bio.lastSample !== null) return false;
  state.bio.running = true;
  state.bio.lastSample = minute;
  event(state, minute, "bio_trial_started", {model: "contained culture productivity", safetyCredit: 0});
  return true;
}

function bioAction(state, minute, actor, action) {
  const allowed = state.bio.running && actor === state.bio.authority && action === "hold_isolate" && state.bio.alertAt !== null;
  if (allowed) state.bio.running = false;
  event(state, minute, allowed ? "bio_isolated" : "bio_write_denied", {actor, action});
  return allowed;
}

function tick(state, minute) {
  const crack = state.crack;
  if (crack?.phase === "isolated" && minute >= crack.verifyAt) {
    // Deimos owns the stop. Independent evidence and a second check from Phobos
    // are required before the remote request. The original observation is already uplinked.
    crack.revision = 2;
    crack.phase = "await_earth";
    crack.earthAt = Math.max(crack.openedAt + crack.delayMin, crack.verifyAt + crack.delayMin);
    event(state, crack.verifyAt, "phobos_verified", {id: crack.id, revision: crack.revision, earthAt: crack.earthAt});
  }
  if (crack?.phase === "returning" && minute >= crack.returnAt) {
    crack.phase = "repair_authorized";
    event(state, crack.returnAt, "repair_authorized", {id: crack.id, revision: crack.revision, elapsedMin: crack.returnAt - crack.openedAt});
  }
  for (const [kind, fault] of Object.entries(state.faults)) {
    if (fault && minute >= fault.until) {
      state.faults[kind] = null;
      event(state, fault.until, "fault_cleared", {kind});
    }
  }
  const bio = state.bio;
  if (bio.running) {
    while (bio.lastSample + SOL <= minute) {
      bio.lastSample += SOL;
      bio.production *= 0.999;
      bio.belowThreshold = bio.production < bio.baseline * 0.95 ? bio.belowThreshold + 1 : 0;
      if (bio.belowThreshold === 3 && bio.alertAt === null) {
        bio.alertAt = bio.lastSample;
        event(state, bio.lastSample, "bio_drift_detected", {actor: "Phobos", relativeOutput: bio.production, safetyCredit: 0});
      }
    }
  }
  state.minute = minute;
}

function cargoAuthorized(state, minute, reason, key, revision) {
  if (state.cargo || (reason === "emergency" && state.earthCargoUsed > 0) ||
      !["emergency", "research"].includes(reason)) return false;
  state.cargo = {reason, key, revision, earthAt: minute + state.delayMin, issuedAt: null, returnAt: null};
  event(state, minute, "earth_cargo_requested", {reason, key, revision, earthAt: state.cargo.earthAt});
  return true;
}

function approveCargo(state, minute, key, revision) {
  const cargo = state.cargo;
  if (!cargo || cargo.issuedAt !== null || cargo.key !== key || cargo.revision !== revision || minute < cargo.earthAt) return false;
  cargo.issuedAt = minute;
  cargo.returnAt = minute + state.delayMin;
  event(state, minute, "earth_cargo_reply_sent", {key, revision, returnAt: cargo.returnAt});
  return true;
}

function cancelCargo(state, minute, reason) {
  if (!state.cargo) return;
  event(state, minute, "earth_cargo_closed", {key: state.cargo.key, reason});
  state.cargo = null;
}

function dispatchCargo(state, minute, eligible) {
  const cargo = state.cargo;
  if (!cargo || cargo.returnAt === null || minute < cargo.returnAt) return false;
  if (!eligible) {
    cancelCargo(state, minute, "eligibility_lost");
    return false;
  }
  if (cargo.reason === "emergency") state.earthCargoUsed++;
  cancelCargo(state, minute, "dispatched");
  return true;
}

function radiationGate(configuration) {
  const geometry = GEOMETRY.find(item => item.id === configuration);
  if (!geometry) return {allow: false, reason: "unsupported_geometry"};
  return {allow: false, reason: "transport_evidence_missing", geometry, gcrMin: null, gcrMax: null, sep: null, neutron: null};
}

function balance(state, options) {
  const {start, minutes, crew, dust, phase, stock, cap, move, record} = options;
  // State changes apply on interval boundaries. The application splits Sols on
  // engine ticks and resolves messages at their stored delivery timestamps.
  const intervalEnd = start + minutes;
  const fraction = minutes / SOL;
  const hours = minutes / 60;
  const {scale, reserves: pool, totals} = state;
  const from = {...stock};
  const greyBefore = pool.grey;
  const batteryBefore = pool.batteryKWh;
  const reach = 48 * scale;
  const efficiency = 0.9;
  const grid = state.faults.power?.value ?? 4;
  const trains = state.faults.process?.value ?? 2;
  const daylight = Math.max(0, Math.sin(Math.PI * 2 * (phase - 0.25)));
  const solar = (18 * scale + options.solarExtraKW) * daylight *
    Math.min(dust, state.faults.dust?.value ?? 1) * hours;
  const reactor = grid * 10 * scale * hours;
  const production = solar + reactor;
  let available = production + Math.min(pool.batteryKWh * efficiency, 8 * scale * hours);
  let used = 0;
  const loadKWh = {};
  const request = (name, demand) => {
    const served = Math.min(demand, available);
    available = Math.max(0, available - served);
    used += served;
    loadKWh[name] = served;
    totals.loadKWh[name] += served;
    return served;
  };
  const desired = {
    wa: NEED.wa * crew * fraction * options.ration,
    o2: NEED.o2 * crew * fraction,
    fo: NEED.fo * crew * fraction * options.ration
  };
  const trainFraction = trains / 2;
  const headroom = key => Math.max(0, cap(key) - stock[key]);
  const habitatDemand = 14 * scale * hours;
  const habitat = request("habitat", habitatDemand);
  const wantedO2 = Math.min(headroom("o2") + desired.o2, state.crew * NEED.o2 * 1.22 * fraction * trainFraction);
  const electrolysisHeadroom = (Math.min(wantedO2 * ENERGY.o2, available) / ENERGY.o2) * WATER_PER_OXYGEN;
  const desiredWater = Math.min(state.crew * (NEED.wa + NEED.o2 * WATER_PER_OXYGEN) * 1.22 * fraction * trainFraction,
    desired.wa + electrolysisHeadroom + Math.min(headroom("wa"), 0.35 * desired.wa));
  const recoveredTarget = Math.min(pool.grey, desiredWater);
  const recovered = request("recovery", recoveredTarget * ENERGY.recovery) / ENERGY.recovery;
  const iceTarget = Math.min(pool.ice, Math.max(0, desiredWater - recovered));
  const ice = request("ice", iceTarget * ENERGY.ice) / ENERGY.ice;
  pool.grey -= recovered;
  pool.ice -= ice;
  record("isru", "ice", -ice);
  const fresh = recovered + ice;
  const oxygenTarget = Math.min(wantedO2, Math.max(0, stock.wa + fresh - desired.wa) / WATER_PER_OXYGEN);
  const oxygen = request("oxygen", oxygenTarget * ENERGY.o2) / ENERGY.o2;
  const electrolysisWater = oxygen * WATER_PER_OXYGEN;
  const hydrogen = electrolysisWater - oxygen;
  const farmTarget = Math.min(headroom("fo") + desired.fo, pool.feed,
    state.crew * NEED.fo * 1.20 * fraction * trainFraction * options.harvestFactor);
  const food = request("farm", farmTarget * ENERGY.fo) / ENERGY.fo;
  pool.feed -= food;
  record("gh", "feed", -food);
  const waUsed = Math.min(desired.wa, Math.max(0, stock.wa + fresh - electrolysisWater));
  const o2Used = Math.min(desired.o2, stock.o2 + oxygen);
  const foUsed = Math.min(desired.fo, stock.fo + food);
  const netWater = fresh - waUsed - electrolysisWater;
  const netOxygen = oxygen - o2Used;
  const netFood = food - foUsed;
  // Simultaneous accounting allows production to feed demand on a full tank.
  // Excess stock goes into a measured overflow rather than disappearing.
  const overflow = {
    wa: Math.max(0, netWater - headroom("wa")),
    o2: Math.max(0, netOxygen - headroom("o2")),
    fo: Math.max(0, netFood - headroom("fo"))
  };
  move("wa", netWater);
  move("o2", netOxygen);
  move("fo", netFood);
  record("isru", "wa", fresh - electrolysisWater - overflow.wa);
  record("isru", "o2", oxygen - overflow.o2);
  record("gh", "fo", food - overflow.fo);
  record("hab", "wa", -waUsed);
  record("hab", "o2", -o2Used);
  record("hab", "fo", -foUsed);
  const greyNew = waUsed * 0.95;
  pool.grey += greyNew;
  const discard = Math.max(0, pool.grey - state.crew * NEED.wa * 2);
  pool.grey -= discard;
  const maintenance = (6 * scale + options.civicExtraKW) * hours;
  const peak = 12 * scale * hours;
  const excavation = phase >= 0.38 && phase < 0.53 ? peak : 0;
  const printing = phase >= 0.53 && phase < 0.68 ? peak : 0;
  const civilRequested = maintenance + excavation + printing;
  const localWork = (name, demand) => request(name, state.isolation ? 0 : demand);
  const civil = localWork("civic", maintenance) + localWork("excavation", excavation) + localWork("printing", printing);
  const net = production - used;
  const discharge = Math.max(0, -net) / efficiency;
  const charge = Math.min(Math.max(0, net), 8 * scale * hours, (reach - pool.batteryKWh) / efficiency);
  pool.batteryKWh = Math.min(reach, Math.max(0, pool.batteryKWh + charge * efficiency - discharge));
  const waste = Math.max(0, net - charge);
  const batteryLoss = (charge + discharge) * (1 - efficiency);
  const criticalShort = habitatDemand - habitat;
  const civicShort = civilRequested - civil;
  totals.hours += hours;
  totals.crewSols += crew * fraction;
  totals.reactorKWh += reactor;
  totals.solarKWh += solar;
  totals.curtailedKWh += waste;
  totals.batteryLossKWh += batteryLoss;
  totals.criticalShortKWh += criticalShort;
  totals.civicShortKWh += civicShort;
  totals.ice += ice;
  totals.waterRecovered += recovered;
  totals.greyDiscarded += discard + waUsed - greyNew;
  totals.o2 += oxygen;
  totals.h2 += hydrogen;
  totals.food += food;
  totals.waterToElectrolysis += electrolysisWater;
  totals.waterConsumed += waUsed;
  totals.o2Consumed += o2Used;
  totals.foodConsumed += foUsed;
  totals.maxEnergyResidualKWh = Math.max(totals.maxEnergyResidualKWh,
    Math.abs(production + batteryBefore - pool.batteryKWh - used - batteryLoss - waste));
  totals.maxWaterResidualKg = Math.max(totals.maxWaterResidualKg,
    Math.abs(from.wa + greyBefore + ice - stock.wa - pool.grey - (waUsed - greyNew) - discard - electrolysisWater - overflow.wa));
  totals.maxOxygenResidualKg = Math.max(totals.maxOxygenResidualKg, Math.abs(from.o2 + oxygen - stock.o2 - o2Used - overflow.o2));
  totals.maxFoodResidualKg = Math.max(totals.maxFoodResidualKg, Math.abs(from.fo + food - stock.fo - foUsed - overflow.fo));
  const unmet = {wa: desired.wa - waUsed, o2: desired.o2 - o2Used, fo: desired.fo - foUsed};
  for (const key of Object.keys(unmet)) totals.unmetKg[key] += unmet[key];
  const critical = criticalShort < 1e-8 && Object.values(unmet).every(v => v < 1e-8);
  const condition = !critical ? "critical" : state.isolation || grid < 4 ? "restricted" : "normal";
  if (condition !== state.gridState) {
    event(state, intervalEnd, "grid_state", {from: state.gridState, to: condition, grid, trains});
    state.gridState = condition;
  }
  state.last = {loadKWh, grid, trains, hours, unmet, critical: criticalShort < 1e-8, civicShortKWh: civicShort, solarKW: solar / hours, reactorKW: reactor / hours,
    criticalShortKWh: criticalShort, maintenancePower: loadKWh.civic / maintenance};
  return state.last;
}

function recordDay(state, sol, stocks, population) {
  const prior = state.days.at(-1);
  const {totals: t, reserves: r} = state;
  const counters = {reactor: t.reactorKWh, solar: t.solarKWh, habitat: t.loadKWh.habitat, recovery: t.loadKWh.recovery, icePump: t.loadKWh.ice,
    electrolysis: t.loadKWh.oxygen, farm: t.loadKWh.farm, civic: t.loadKWh.civic,
    excavation: t.loadKWh.excavation, printing: t.loadKWh.printing, shed: t.civicShortKWh, critical: t.criticalShortKWh};
  const elapsedKWh = Object.fromEntries(Object.entries(counters).map(([k, value]) => [k, value - (prior?.counters[k] ?? 0)]));
  const shortageTotalsKg = {...t.unmetKg};
  const unmetKg = Object.fromEntries(Object.entries(shortageTotalsKg).map(([k, value]) => [k, value - (prior?.shortageTotalsKg?.[k] ?? 0)]));
  const hours = t.hours - (prior?.totalHours ?? 0);
  state.days.push({sol, hours, population, stocks: {...stocks}, stagedIce: r.ice, stagedFeed: r.feed,
    elapsedKWh, counters, unmetKg, shortageTotalsKg, totalHours: t.hours});
  if (state.days.length > 2000) state.days.shift();
}

const api = {SOL, NEED, ENERGY, GEOMETRY, create, restore, event, tick, balance, recordDay, startCrack, approveRepair, verifyRepair, applyFault,
  visit, startBio, bioAction, cargoAuthorized, approveCargo, cancelCargo, dispatchCargo, radiationGate};
if (typeof module !== "undefined" && module.exports) module.exports = api;
else root.AresHy9Mission = Object.freeze(api);
})(globalThis);
