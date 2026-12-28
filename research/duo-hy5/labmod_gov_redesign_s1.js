// FILE: labmod_gov_redesign_s1.js
(function () {
  "use strict";

  var MOD_ID = "labmod_gov_redesign_s1";
  var VERSION = "1.0.0";
  var GOV_ID = "gov";
  var ZONE_ID = "ratsplatz";
  var ASSET_ID = "asset_gov_command";

  var GOV_SPEC = {
    id: GOV_ID,
    n: "Rat / Entscheidungszentrum",
    c: "#e8a33d",
    tier: 2,
    generatorType: "command",
    assetId: ASSET_ID
  };

  var ZONE_SPEC = {
    id: ZONE_ID,
    n: "Ratsplatz",
    x: 46,
    y: 20,
    w: 6,
    h: 5,
    kind: "plaza"
  };

  var ASSET_SPEC = {
    id: ASSET_ID,
    kind: "building",
    proc: "house",
    w: 8,
    h: 7,
    colors: ["#e8a33d", "#c9bca8", "#2a1e16"]
  };

  var BEACONS = [
    { type: "beacon", x: 46, y: 20, r: 1, c: "#e8a33d" },
    { type: "beacon", x: 51, y: 20, r: 1, c: "#e8a33d" },
    { type: "beacon", x: 46, y: 24, r: 1, c: "#c9bca8" },
    { type: "beacon", x: 51, y: 24, r: 1, c: "#c9bca8" }
  ];

  function getState(ctx) {
    return (ctx && (ctx.state || ctx.world || ctx.snapshot)) || {};
  }

  function getModules(state) {
    var m = state.modules;
    return Array.isArray(m) ? m : [];
  }

  function getRoads(state) {
    var r = state.roads;
    return Array.isArray(r) ? r : [];
  }

  function getZones(state) {
    var z = state.zones;
    return Array.isArray(z) ? z : [];
  }

  function hasRoad(roads, a, b) {
    for (var i = 0; i < roads.length; i++) {
      var r = roads[i];
      var fa = null, ta = null;
      if (Array.isArray(r) && r.length >= 2) { fa = r[0]; ta = r[1]; }
      else if (r && typeof r === "object") { fa = r.from; ta = r.to; }
      if ((fa === a && ta === b) || (fa === b && ta === a)) return true;
    }
    return false;
  }

  function hasZone(zones, id) {
    for (var i = 0; i < zones.length; i++) {
      if (zones[i] && zones[i].id === id) return true;
    }
    return false;
  }

  function findModule(modules, id) {
    for (var i = 0; i < modules.length; i++) {
      if (modules[i] && modules[i].id === id) return modules[i];
    }
    return null;
  }

  function ensureGovDesign(ctx) {
    var state = getState(ctx);
    var modules = getModules(state);
    var roads = getRoads(state);
    var zones = getZones(state);
    var ops = [];
    var gov = findModule(modules, GOV_ID);

    if (gov) {
      if (gov.c !== GOV_SPEC.c || gov.n !== GOV_SPEC.n) {
        ops.push({ type: "recolor_module", id: GOV_ID, c: GOV_SPEC.c, n: GOV_SPEC.n });
      }
      if (gov.generatorType !== GOV_SPEC.generatorType || gov.tier !== GOV_SPEC.tier) {
        ops.push({ type: "applyModuleSpec", id: GOV_ID, tier: GOV_SPEC.tier, generatorType: GOV_SPEC.generatorType });
      }
      if (gov.assetId !== GOV_SPEC.assetId) {
        ops.push({ type: "register_asset", id: ASSET_SPEC.id, kind: ASSET_SPEC.kind, proc: ASSET_SPEC.proc, w: ASSET_SPEC.w, h: ASSET_SPEC.h, colors: ASSET_SPEC.colors });
        ops.push({ type: "setModuleAsset", id: GOV_ID, assetId: ASSET_SPEC.id });
      }
    }

    if (!hasZone(zones, ZONE_ID)) {
      ops.push({ type: "define_zone", id: ZONE_SPEC.id, n: ZONE_SPEC.n, x: ZONE_SPEC.x, y: ZONE_SPEC.y, w: ZONE_SPEC.w, h: ZONE_SPEC.h, kind: ZONE_SPEC.kind });
      for (var i = 0; i < BEACONS.length; i++) {
        var b = BEACONS[i];
        ops.push({ type: "add_decor", kind: b.type, x: b.x, y: b.y, r: b.r, c: b.c });
      }
      ops.push({ type: "scatter_decor", kind: "path", n: 6, x: ZONE_SPEC.x, y: ZONE_SPEC.y, w: ZONE_SPEC.w, h: ZONE_SPEC.h });
    }

    if (gov && !hasRoad(roads, GOV_ID, "hab")) {
      ops.push({ type: "set_roads", add: [{ from: "hab", to: GOV_ID }] });
    }

    return {
      ops: ops,
      directives: ops.length ? ["gov_redesign_s1:apply"] : ["gov_redesign_s1:noop"],
      notes: [
        "RQ3/RQ4: Ratsplatz-Zone vorhanden und gov-hab-Road intakt; messbare Erwartung: gov-Traffic/Interaktionen in 3 Sols um >=10% steigend oder stabil ueber Baseline 175 [erfunden/nochnichtbestätigt]."
      ],
      draw: [
        { type: "rect", x: ZONE_SPEC.x, y: ZONE_SPEC.y, w: ZONE_SPEC.w, h: ZONE_SPEC.h, c: "rgba(232,163,61,0.12)", stroke: "#e8a33d" },
        { type: "text", x: ZONE_SPEC.x + 0.2, y: ZONE_SPEC.y - 0.3, text: "Ratsplatz", c: "#e8a33d" }
      ]
    };
  }

  register({
    id: MOD_ID,
    version: VERSION,
    panels: [],
    hooks: {
      nightly: function (ctx) { return ensureGovDesign(ctx); },
      daily: function (ctx) { return ensureGovDesign(ctx); }
    }
  });
})();


