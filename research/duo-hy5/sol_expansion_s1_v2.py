# FILE: sol_expansion_s1_v2.py
"""Baumeister-Paket: S1 Solarexpansion fuer Dario Solberg (v2, ueberarbeitet).

- Liest optional JSON-State von stdin: {"map": {"w":..,"h":..}, "modules":[...]}
- Faellt auf eingebetteten S1-Ist-Stand zurueck.
- Schreibt bei direktem Lauf duo_data/sol_expansion_s1.json und gibt JSON auf stdout aus.
- Erzeugt Worldbuilder-Aktionen: upsert_module, set_roads (add).
"""

from __future__ import annotations

import json
import os
import sys
from typing import Any

OUT_PATH = os.path.join("duo_data", "sol_expansion_s1.json")

DEFAULT_STATE: dict[str, Any] = {
    "map": {"w": 80, "h": 45},
    "modules": [
        {"id": "hab", "n": "Habitat", "x": 34, "y": 18, "w": 12, "h": 9},
        {"id": "gh", "n": "Gew\u00e4chshaus", "x": 8, "y": 6, "w": 14, "h": 8},
        {"id": "isru", "n": "ISRU-Anlage", "x": 58, "y": 6, "w": 13, "h": 8},
        {"id": "sol", "n": "Solarfeld", "x": 8, "y": 30, "w": 16, "h": 9},
        {"id": "fab", "n": "Fabrik", "x": 56, "y": 31, "w": 14, "h": 8},
        {"id": "lab", "n": "Labor", "x": 34, "y": 5, "w": 12, "h": 7},
        {"id": "med", "n": "Klinik", "x": 20, "y": 19, "w": 8, "h": 7},
        {"id": "gov", "n": "Rat", "x": 52, "y": 19, "w": 8, "h": 7},
        {"id": "pad", "n": "Landepad", "x": 34, "y": 33, "w": 12, "h": 8},
    ],
}

SPECS: list[dict[str, Any]] = [
    {
        "id": "sol2",
        "n": "Solarfeld Ost",
        "x": 26,
        "y": 30,
        "w": 8,
        "h": 5,
        "c": "#d9a441",
        "min_x": 26,
        "min_y": 28,
        "road_to": "hab",
    },
    {
        "id": "sol3",
        "n": "Solarfeld Nordost",
        "x": 50,
        "y": 24,
        "w": 8,
        "h": 5,
        "c": "#d9a441",
        "min_x": 50,
        "min_y": 24,
        "road_to": "hab",
    },
]


def _norm_modules(state: dict[str, Any]) -> list[dict[str, Any]]:
    modules = state.get("modules", [])
    out: list[dict[str, Any]] = []
    for m in modules:
        try:
            out.append(
                {
                    "id": str(m.get("id", "")),
                    "n": str(m.get("n", m.get("id", ""))),
                    "x": int(m["x"]),
                    "y": int(m["y"]),
                    "w": int(m["w"]),
                    "h": int(m["h"]),
                }
            )
        except Exception:
            continue
    return out


def _bounds_ok(m: dict[str, Any], map_w: int, map_h: int) -> bool:
    return (
        m["x"] >= 0
        and m["y"] >= 0
        and m["w"] > 0
        and m["h"] > 0
        and m["x"] + m["w"] <= map_w
        and m["y"] + m["h"] <= map_h
    )


def _collides(a: dict[str, Any], b: dict[str, Any]) -> bool:
    return not (
        a["x"] + a["w"] <= b["x"]
        or b["x"] + b["w"] <= a["x"]
        or a["y"] + a["h"] <= b["y"]
        or b["y"] + b["h"] <= a["y"]
    )


def _candidate_positions(spec: dict[str, Any], map_w: int, map_h: int) -> list[tuple[int, int]]:
    # Deterministic: requested position first, then row-major scan from min bounds.
    base_x, base_y = int(spec["x"]), int(spec["y"])
    min_x = max(0, int(spec.get("min_x", 0)))
    min_y = max(0, int(spec.get("min_y", 0)))
    max_x = max(min_x, map_w - int(spec["w"]))
    max_y = max(min_y, map_h - int(spec["h"]))
    positions = [(base_x, base_y)]
    for y in range(min_y, max_y + 1):
        for x in range(min_x, max_x + 1):
            if x == base_x and y == base_y:
                continue
            positions.append((x, y))
    # Deduplicate while preserving order
    seen: set[tuple[int, int]] = set()
    out: list[tuple[int, int]] = []
    for p in positions:
        if p not in seen:
            seen.add(p)
            out.append(p)
    return out


def _find_placement(
    spec: dict[str, Any],
    occupied: list[dict[str, Any]],
    map_w: int,
    map_h: int,
) -> tuple[dict[str, Any] | None, list[dict[str, Any]], str | None]:
    attempts: list[dict[str, Any]] = []
    for idx, (x, y) in enumerate(_candidate_positions(spec, map_w, map_h)):
        cand = {**spec, "x": x, "y": y}
        in_bounds = _bounds_ok(cand, map_w, map_h)
        colliders = [o["id"] for o in occupied if in_bounds and _collides(cand, o)]
        rec = {"x": x, "y": y, "bounds": in_bounds, "colliders": colliders}
        if idx < 41 or (in_bounds and not colliders):
            attempts.append(rec)
        if in_bounds and not colliders:
            return cand, attempts[:41], None
    return None, attempts[:41], "no_collision_free_position"


def _validate_actions(actions: list[dict[str, Any]], all_modules: list[dict[str, Any]], map_w: int, map_h: int) -> dict[str, Any]:
    collisions: list[list[str]] = []
    for i, a in enumerate(all_modules):
        for b in all_modules[i + 1 :]:
            if _collides(a, b):
                collisions.append([str(a.get("id")), str(b.get("id"))])
    bounds_ok = all(_bounds_ok(m, map_w, map_h) for m in all_modules)
    known_ids = {str(m.get("id")) for m in all_modules}
    roads_shape_ok = True
    roads_targets_exist = True
    for a in actions:
        if a.get("type") != "set_roads":
            continue
        add = a.get("add")
        if not isinstance(add, list):
            roads_shape_ok = False
            continue
        for r in add:
            if not isinstance(r, dict):
                roads_shape_ok = False
                continue
            frm = r.get("from")
            to = r.get("to")
            if not isinstance(frm, str) or not isinstance(to, str) or not frm or not to:
                roads_shape_ok = False
                continue
            if frm not in known_ids or to not in known_ids:
                roads_targets_exist = False
    roads_ok = roads_shape_ok and roads_targets_exist
    return {
        "Kollisionen": len(collisions),
        "Bounds": "ok" if bounds_ok else "fehler",
        "Roads": "ok" if roads_ok else "fehler",
        "collisions": len(collisions),
        "collision_pairs": collisions,
        "bounds_ok": bounds_ok,
        "roads_ok": roads_ok,
        "roads_targets_exist": roads_targets_exist,
        "roads_shape_ok": roads_shape_ok,
    }


def solve(state: dict[str, Any] | None = None) -> dict[str, Any]:
    state = state if isinstance(state, dict) else DEFAULT_STATE
    map_cfg = state.get("map") if isinstance(state.get("map"), dict) else DEFAULT_STATE["map"]
    try:
        map_w = int(map_cfg.get("w", 80))
        map_h = int(map_cfg.get("h", 45))
    except Exception:
        map_w, map_h = 80, 45

    modules = _norm_modules(state)
    existing_ids = {m["id"] for m in modules}
    occupied = list(modules)
    actions: list[dict[str, Any]] = []
    placements: list[dict[str, Any]] = []
    errors: list[dict[str, Any]] = []

    for spec in SPECS:
        if spec["id"] in existing_ids:
            err = {"id": spec["id"], "error": "duplicate_id", "detail": "Module-ID existiert bereits"}
            errors.append(err)
            placements.append({"id": spec["id"], "status": "failed", "reason": "duplicate_id", "requested": {k: spec[k] for k in ["x", "y", "w", "h", "min_x", "min_y"]}})
            continue
        placement, attempts, reason = _find_placement(spec, occupied, map_w, map_h)
        report: dict[str, Any] = {
            "id": spec["id"],
            "requested": {k: spec[k] for k in ["x", "y", "w", "h", "min_x", "min_y"]},
            "attempts_logged": attempts,
        }
        if placement is None:
            report["status"] = "failed"
            report["reason"] = reason or "no_collision_free_position"
            errors.append({"id": spec["id"], "error": report["reason"], "attempts_logged": len(attempts)})
            placements.append(report)
            continue

        report["status"] = "ok"
        report["placed"] = {k: placement[k] for k in ["id", "n", "x", "y", "w", "h", "c"]}
        placements.append(report)
        occupied.append({k: placement[k] for k in ["id", "n", "x", "y", "w", "h"]})
        existing_ids.add(placement["id"])
        actions.append(
            {
                "type": "upsert_module",
                "id": placement["id"],
                "n": placement["n"],
                "x": placement["x"],
                "y": placement["y"],
                "w": placement["w"],
                "h": placement["h"],
                "c": placement["c"],
            }
        )
        actions.append({"type": "set_roads", "add": [{"from": placement["id"], "to": spec["road_to"]}]})

    validation = _validate_actions(actions, occupied, map_w, map_h)
    validation["new_module_count"] = len([a for a in actions if a.get("type") == "upsert_module"])
    validation["errors"] = errors
    validation["ok"] = (
        validation["collisions"] == 0
        and validation["bounds_ok"] is True
        and validation["roads_ok"] is True
        and not errors
    )
    validation["report"] = f"Kollisionen={validation['Kollisionen']}, Bounds={validation['Bounds']}, Roads={validation['Roads']}"

    return {
        "ticket": "S1/Dario Solberg: Solarmodule",
        "artifact": OUT_PATH.replace("\\", "/"),
        "map": {"w": map_w, "h": map_h},
        "actions": actions,
        "expected_effect": {
            "summary": "Erhoehte Solarreserve/Redundanz bei Staubsturm oder Ausfall; Pufferkapazitaet steigt.",
            "current_power_sim_pct": 100,
            "model_status": "erfunden/nochnichtbestätigt, im Simulationsmodell zu verifizieren",
            "new_modules": [a["id"] for a in actions if a.get("type") == "upsert_module"],
        },
        "validation": validation,
        "placements": placements,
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
            if isinstance(parsed, dict):
                state = parsed
            else:
                state = DEFAULT_STATE
        except json.JSONDecodeError as e:
            err = {
                "error": "invalid_json",
                "detail": str(e),
                "validation": {"Kollisionen": "n/a", "Bounds": "fehler", "Roads": "fehler", "ok": False, "errors": [{"error": "invalid_json"}]},
            }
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
