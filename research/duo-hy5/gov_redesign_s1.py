# FILE: gov_redesign_s1.py
"""Baumeister-Paket S1: Rats-Design Redesign (Ingrid Cohen).

- stdin optional: JSON-State {"map":{"w","h"},"modules":[...],"roads":[...]}.
- Fallback: eingebetteter S1-Weltzustand (Lagebericht).
- Schreibt duo_data/gov_redesign_s1.json.
- stdout: JSON Ergebnis.
- Exit 0 nur bei validation.ok == true, 1 bei Validierungsfehlern, 2 bei ungueltigem JSON.
"""

from __future__ import annotations

import json
import os
import sys
from typing import Any

OUT_PATH = os.path.join("duo_data", "gov_redesign_s1.json")
TICKET = "S1/Baumeister-Postkasten/Ingrid Cohen"

DEFAULT_STATE: dict[str, Any] = {
    "map": {"w": 80, "h": 45},
    "modules": [
        {"id": "hab", "n": "Habitat", "x": 34, "y": 18, "w": 12, "h": 9, "c": "#b98a62"},
        {"id": "gh", "n": "Gew\u00e4chshaus", "x": 8, "y": 6, "w": 14, "h": 8, "c": "#8fa86b"},
        {"id": "isru", "n": "ISRU-Anlage", "x": 58, "y": 6, "w": 13, "h": 8, "c": "#9baec4"},
        {"id": "sol", "n": "Solarfeld", "x": 8, "y": 30, "w": 16, "h": 9, "c": "#d9a441"},
        {"id": "fab", "n": "Fabrik", "x": 56, "y": 31, "w": 14, "h": 8, "c": "#c4774c"},
        {"id": "lab", "n": "Labor", "x": 34, "y": 5, "w": 12, "h": 7, "c": "#a98ba6"},
        {"id": "med", "n": "Klinik", "x": 20, "y": 19, "w": 8, "h": 7, "c": "#c88c80"},
        {"id": "gov", "n": "Rat", "x": 52, "y": 19, "w": 8, "h": 7, "c": "#e8a33d"},
        {"id": "pad", "n": "Landepad", "x": 34, "y": 33, "w": 12, "h": 8, "c": "#cfc0ae"},
    ],
    "roads": [
        ["hab", "gh"], ["hab", "isru"], ["hab", "sol"], ["hab", "fab"],
        ["hab", "lab"], ["hab", "med"], ["hab", "gov"], ["hab", "pad"],
    ],
}

# Ratsplatz: westlich vor gov, im freien Korridor zwischen hab (x<=46) und gov (x>=52)
RATSPLATZ = {"id": "ratsplatz", "n": "Ratsplatz", "x": 46, "y": 20, "w": 6, "h": 5, "kind": "plaza"}
GOV_TARGET = {"id": "gov", "n": "Rat / Entscheidungszentrum", "c": "#e8a33d", "assetId": "asset_gov_command"}
GOV_ASSET = {"id": "asset_gov_command", "kind": "building", "proc": "house", "w": 8, "h": 7, "colors": ["#e8a33d", "#c9bca8", "#2a1e16"]}


def _norm_modules(state: dict[str, Any]) -> list[dict[str, Any]]:
    out: list[dict[str, Any]] = []
    for m in state.get("modules", []) or []:
        try:
            out.append({
                "id": str(m.get("id", "")),
                "n": str(m.get("n", m.get("id", ""))),
                "x": int(m["x"]), "y": int(m["y"]),
                "w": int(m["w"]), "h": int(m["h"]),
                "c": str(m.get("c", "")),
            })
        except Exception:
            continue
    return out


def _norm_roads(state: dict[str, Any]) -> list[list[str]]:
    roads = []
    for r in state.get("roads", []) or []:
        if isinstance(r, (list, tuple)) and len(r) == 2:
            roads.append([str(r[0]), str(r[1])])
        elif isinstance(r, dict) and "from" in r and "to" in r:
            roads.append([str(r["from"]), str(r["to"])])
    return roads


def _bounds_ok_rect(x: int, y: int, w: int, h: int, map_w: int, map_h: int) -> bool:
    return x >= 0 and y >= 0 and w > 0 and h > 0 and x + w <= map_w and y + h <= map_h


def _bounds_ok(m: dict[str, Any], map_w: int, map_h: int) -> bool:
    return _bounds_ok_rect(int(m["x"]), int(m["y"]), int(m["w"]), int(m["h"]), map_w, map_h)


def _collides(a: dict[str, Any], b: dict[str, Any]) -> bool:
    return not (
        a["x"] + a["w"] <= b["x"] or b["x"] + b["w"] <= a["x"] or
        a["y"] + a["h"] <= b["y"] or b["y"] + b["h"] <= a["y"]
    )


def _road_exists(roads: list[list[str]], a: str, b: str) -> bool:
    s = {a, b}
    return any({str(r[0]), str(r[1])} == s for r in roads)


def solve(state: dict[str, Any] | None = None) -> dict[str, Any]:
    state = state if isinstance(state, dict) else DEFAULT_STATE
    map_cfg = state.get("map") if isinstance(state.get("map"), dict) else DEFAULT_STATE["map"]
    try:
        map_w = int(map_cfg.get("w", 80))
        map_h = int(map_cfg.get("h", 45))
    except Exception:
        map_w, map_h = 80, 45

    modules = _norm_modules(state)
    roads = _norm_roads(state)
    errors: list[dict[str, Any]] = []
    actions: list[dict[str, Any]] = []

    gov = next((m for m in modules if m["id"] == "gov"), None)
    if gov is None:
        errors.append({"error": "missing_module", "id": "gov", "detail": "gov-Modul fehlt im State."})

    # Bounds checks
    bounds_errors: list[str] = []
    for m in modules:
        if not _bounds_ok(m, map_w, map_h):
            bounds_errors.append(m["id"])
    zone_bounds_ok = _bounds_ok_rect(RATSPLATZ["x"], RATSPLATZ["y"], RATSPLATZ["w"], RATSPLATZ["h"], map_w, map_h)
    if not zone_bounds_ok:
        bounds_errors.append(RATSPLATZ["id"])
        errors.append({"error": "zone_out_of_bounds", "id": RATSPLATZ["id"]})

    # Zone collision check against existing modules
    zone_rect = {k: RATSPLATZ[k] for k in ["x", "y", "w", "h"]}
    zone_rect["id"] = RATSPLATZ["id"]
    zone_colliders = sorted([m["id"] for m in modules if _collides(zone_rect, m)])
    zone_clear = len(zone_colliders) == 0 and zone_bounds_ok
    if zone_colliders:
        errors.append({"error": "zone_collision", "id": RATSPLATZ["id"], "colliders": zone_colliders})

    # Module-module collisions (existing)
    collision_pairs: list[list[str]] = []
    for i, a in enumerate(modules):
        for b in modules[i + 1:]:
            if _collides(a, b):
                collision_pairs.append(sorted([a["id"], b["id"]]))

    # Road check
    road_to_hab = _road_exists(roads, "gov", "hab")
    if not road_to_hab:
        actions.append({"type": "set_roads", "add": [{"from": "hab", "to": "gov"}]})
        road_to_hab_after = True
    else:
        road_to_hab_after = True

    # Gov redesign actions (idempotent styling/spec)
    actions.append({
        "type": "recolor_module",
        "id": "gov",
        "c": GOV_TARGET["c"],
        "n": GOV_TARGET["n"],
    })
    actions.append({
        "type": "applyModuleSpec",
        "id": "gov",
        "tier": 2,
        "generatorType": "command",
    })
    actions.append({
        "type": "register_asset",
        "id": GOV_ASSET["id"],
        "kind": GOV_ASSET["kind"],
        "proc": GOV_ASSET["proc"],
        "w": GOV_ASSET["w"],
        "h": GOV_ASSET["h"],
        "colors": GOV_ASSET["colors"],
    })
    actions.append({
        "type": "setModuleAsset",
        "id": "gov",
        "assetId": GOV_ASSET["id"],
    })

    # Ratsplatz zone
    actions.append({
        "type": "define_zone",
        "id": RATSPLATZ["id"],
        "n": RATSPLATZ["n"],
        "x": RATSPLATZ["x"],
        "y": RATSPLATZ["y"],
        "w": RATSPLATZ["w"],
        "h": RATSPLATZ["h"],
        "kind": RATSPLATZ["kind"],
    })

    # Wayfinding/lighting/marking decor - deterministic, within zone/bounds
    for b in [
        {"kind": "beacon", "x": 46, "y": 20, "r": 1, "c": "#e8a33d"},
        {"kind": "beacon", "x": 51, "y": 20, "r": 1, "c": "#e8a33d"},
        {"kind": "beacon", "x": 46, "y": 24, "r": 1, "c": "#c9bca8"},
        {"kind": "beacon", "x": 51, "y": 24, "r": 1, "c": "#c9bca8"},
    ]:
        actions.append({"type": "add_decor", "kind": b["kind"], "x": b["x"], "y": b["y"], "r": b["r"], "c": b["c"]})
    actions.append({
        "type": "scatter_decor",
        "kind": "path",
        "n": 6,
        "x": RATSPLATZ["x"],
        "y": RATSPLATZ["y"],
        "w": RATSPLATZ["w"],
        "h": RATSPLATZ["h"],
    })

    # Validation
    bounds_ok = len(bounds_errors) == 0
    collisions_ok = len(collision_pairs) == 0
    ok = bounds_ok and collisions_ok and zone_clear and road_to_hab_after and len(errors) == 0 and gov is not None

    validation = {
        "ok": ok,
        "bounds": "ok" if bounds_ok else "fehler",
        "collisions": collision_pairs,
        "road_to_hab": road_to_hab_after,
        "zone_clear": zone_clear,
        "errors": errors,
        "actions_count": len(actions),
        # diagnostic extras
        "bounds_errors": bounds_errors,
        "zone_colliders": zone_colliders,
        "road_existed": road_to_hab,
        "gov_found": gov is not None,
    }

    return {
        "ticket": TICKET,
        "artifact": OUT_PATH.replace("\\", "/"),
        "map": {"w": map_w, "h": map_h},
        "target": {
            "gov": GOV_TARGET,
            "zone": RATSPLATZ,
            "asset": GOV_ASSET,
        },
        "actions": actions,
        "validation": validation,
    }


def _write_output(result: dict[str, Any], path: str = OUT_PATH) -> None:
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(result, f, ensure_ascii=False, indent=2)
        f.write("\n")


def main() -> int:
    state: dict[str, Any] | None = None
    raw = ""
    if not sys.stdin.isatty():
        raw = sys.stdin.read().strip()
    if raw:
        try:
            parsed = json.loads(raw)
            state = parsed if isinstance(parsed, dict) else DEFAULT_STATE
        except json.JSONDecodeError as e:
            err = {
                "ticket": TICKET,
                "artifact": OUT_PATH.replace("\\", "/"),
                "actions": [],
                "validation": {
                    "ok": False,
                    "bounds": "fehler",
                    "collisions": [],
                    "road_to_hab": False,
                    "zone_clear": False,
                    "errors": [{"error": "invalid_json", "detail": str(e)}],
                    "actions_count": 0,
                },
            }
            _write_output(err, OUT_PATH)
            json.dump(err, sys.stdout, ensure_ascii=False)
            sys.stdout.write("\n")
            return 2

    result = solve(state)
    _write_output(result, OUT_PATH)
    json.dump(result, sys.stdout, ensure_ascii=False, indent=2)
    sys.stdout.write("\n")
    return 0 if result.get("validation", {}).get("ok") else 1


if __name__ == "__main__":
    raise SystemExit(main())


