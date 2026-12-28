# FILE: sol_expansion_s1_v3.py
"""Baumeister-Paket S1: Solarexpansion v3 fuer Dario Solberg.

- stdin optional: JSON-State {"map":{"w","h"},"modules":[...]}.
- Fallback: eingebetteter S1-Weltzustand (Lagebericht).
- Schreibt duo_data/sol_expansion_s1_v3.json.
- Exit 0 bei gueltigem Plan, 1 bei Validierungsfehlern, 2 bei ungueltigem JSON.
"""

from __future__ import annotations

import json
import os
import sys
from typing import Any

OUT_PATH = os.path.join("duo_data", "sol_expansion_s1_v3.json")
TICKET = "S1/Dario Solberg"

DEFAULT_STATE: dict[str, Any] = {
    "map": {"w": 80, "h": 45},
    "modules": [
        {"id": "hab", "n": "Habitat", "x": 34, "y": 15, "w": 12, "h": 9},
        {"id": "gh", "n": "Gew\u00e4chshaus", "x": 8, "y": 6, "w": 14, "h": 10},
        {"id": "isru", "n": "ISRU-Anlage", "x": 58, "y": 6, "w": 13, "h": 8},
        {"id": "sol", "n": "Solarfeld", "x": 8, "y": 30, "w": 16, "h": 9},
        {"id": "fab", "n": "Fabrik", "x": 56, "y": 31, "w": 14, "h": 8},
        {"id": "lab", "n": "Labor", "x": 34, "y": 5, "w": 12, "h": 7},
        {"id": "med", "n": "Klinik", "x": 20, "y": 19, "w": 8, "h": 7},
        {"id": "gov", "n": "Rat", "x": 52, "y": 19, "w": 8, "h": 7},
        {"id": "pad", "n": "Landepad", "x": 34, "y": 33, "w": 12, "h": 8},
        {"id": "b1", "n": "Solarfeld", "x": 24, "y": 30, "w": 16, "h": 9},
    ],
}

SPECS: list[dict[str, Any]] = [
    {
        "id": "sol_ext_a",
        "n": "Solarmodul Ext A",
        "w": 8,
        "h": 5,
        "c": "#d9a441",
        "x": 0,
        "y": 0,
        "road_to": "hab",
    },
    {
        "id": "sol_ext_b",
        "n": "Solarmodul Ext B",
        "w": 8,
        "h": 5,
        "c": "#d9a441",
        "x": 8,
        "y": 0,
        "road_to": "hab",
    },
]


def _norm_modules(state: dict[str, Any]) -> list[dict[str, Any]]:
    out: list[dict[str, Any]] = []
    for m in state.get("modules", []) or []:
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
    # Deterministisch: Wunschposition zuerst, dann zeilenweise Scan.
    base_x, base_y = int(spec["x"]), int(spec["y"])
    max_x = map_w - int(spec["w"])
    max_y = map_h - int(spec["h"])
    positions: list[tuple[int, int]] = []
    if 0 <= base_x <= max_x and 0 <= base_y <= max_y:
        positions.append((base_x, base_y))
    for y in range(0, max_y + 1):
        for x in range(0, max_x + 1):
            if x == base_x and y == base_y:
                continue
            positions.append((x, y))
    return positions


def _find_placement(
    spec: dict[str, Any], occupied: list[dict[str, Any]], map_w: int, map_h: int
) -> tuple[dict[str, Any] | None, list[dict[str, Any]], str | None]:
    attempts: list[dict[str, Any]] = []
    for idx, (x, y) in enumerate(_candidate_positions(spec, map_w, map_h)):
        cand = {**spec, "x": x, "y": y}
        in_bounds = _bounds_ok(cand, map_w, map_h)
        colliders = sorted([o["id"] for o in occupied if in_bounds and _collides(cand, o)])
        rec = {"idx": idx, "x": x, "y": y, "bounds": in_bounds, "colliders": colliders}
        if idx < 60 or (in_bounds and not colliders):
            attempts.append(rec)
        if in_bounds and not colliders:
            return cand, attempts[:60], None
    return None, attempts[:60], "no_collision_free_position"


def _validate(
    actions: list[dict[str, Any]],
    all_modules: list[dict[str, Any]],
    map_w: int,
    map_h: int,
    placements: list[dict[str, Any]],
    errors: list[dict[str, Any]],
    new_ids: set[str],
) -> dict[str, Any]:
    collision_pairs: list[list[str]] = []
    for i, a in enumerate(all_modules):
        for b in all_modules[i + 1 :]:
            if _collides(a, b):
                collision_pairs.append(sorted([str(a.get("id")), str(b.get("id"))]))
    new_collision_pairs = [p for p in collision_pairs if p[0] in new_ids or p[1] in new_ids]
    bounds_ok_all = all(_bounds_ok(m, map_w, map_h) for m in all_modules)
    new_bounds_ok = all(_bounds_ok(m, map_w, map_h) for m in all_modules if str(m.get("id")) in new_ids)
    known_ids = {str(m.get("id")) for m in all_modules}
    roads_shape_ok = True
    roads_targets_exist = True
    road_checks: list[dict[str, Any]] = []
    for a in actions:
        if a.get("type") != "set_roads":
            continue
        add = a.get("add")
        if not isinstance(add, list):
            roads_shape_ok = False
            roads_targets_exist = False
            road_checks.append({"ok": False, "reason": "add_not_list"})
            continue
        for r in add:
            if not isinstance(r, dict):
                roads_shape_ok = False
                roads_targets_exist = False
                road_checks.append({"ok": False, "reason": "edge_not_dict"})
                continue
            frm, to = r.get("from"), r.get("to")
            shape = isinstance(frm, str) and isinstance(to, str) and bool(frm) and bool(to)
            exists = shape and frm in known_ids and to in known_ids
            roads_shape_ok = roads_shape_ok and shape
            roads_targets_exist = roads_targets_exist and exists
            road_checks.append({"from": frm, "to": to, "shape_ok": shape, "targets_exist": exists, "ok": shape and exists})

    roads_ok = roads_shape_ok and roads_targets_exist
    plan_ok = len(new_collision_pairs) == 0 and new_bounds_ok and roads_ok and not errors
    report = (
        f"Kollisionen={len(new_collision_pairs)} (gesamt={len(collision_pairs)}), "
        f"Bounds={'ok' if new_bounds_ok else 'fehler'}, Roads={'ok' if roads_ok else 'fehler'}, errors={len(errors)}"
    )
    return {
        "Kollisionen": len(new_collision_pairs),
        "Bounds": "ok" if new_bounds_ok else "fehler",
        "Roads": "ok" if roads_ok else "fehler",
        "ok": plan_ok,
        "collision_pairs": new_collision_pairs,
        "all_collision_pairs": collision_pairs,
        "roads_targets_exist": roads_targets_exist,
        "errors": errors,
        "report": report,
        "bounds_ok": new_bounds_ok,
        "bounds_ok_all": bounds_ok_all,
        "roads_shape_ok": roads_shape_ok,
        "road_checks": road_checks,
        "placements": placements,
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
        base_report = {"id": spec["id"], "requested": {"x": spec["x"], "y": spec["y"], "w": spec["w"], "h": spec["h"]}}
        if spec["id"] in existing_ids:
            err = {
                "id": spec["id"],
                "error": "duplicate_id",
                "detail": "Module-ID existiert bereits; keine stille Ueberschreibung.",
            }
            errors.append(err)
            placements.append({**base_report, "status": "failed", "reason": "duplicate_id", "attempts": []})
            continue

        placement, attempts, reason = _find_placement(spec, occupied, map_w, map_h)
        if placement is None:
            err = {
                "id": spec["id"],
                "error": reason or "no_collision_free_position",
                "detail": "Keine kollisionsfreie/in-Bounds Position gefunden; Alternativpositionen deterministisch geprueft.",
                "attempts_logged": len(attempts),
            }
            errors.append(err)
            placements.append({**base_report, "status": "failed", "reason": err["error"], "attempts": attempts})
            continue

        placements.append(
            {
                **base_report,
                "status": "ok",
                "placed": {k: placement[k] for k in ["id", "n", "x", "y", "w", "h", "c"]},
                "attempts": attempts,
            }
        )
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

    new_ids = {a["id"] for a in actions if a.get("type") == "upsert_module"}
    validation = _validate(actions, occupied, map_w, map_h, placements, errors, new_ids)
    return {
        "ticket": TICKET,
        "artifact": OUT_PATH.replace("\\", "/"),
        "map": {"w": map_w, "h": map_h},
        "actions": actions,
        "placements": placements,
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
                "placements": [],
                "validation": {
                    "Kollisionen": "n/a",
                    "Bounds": "fehler",
                    "Roads": "fehler",
                    "ok": False,
                    "collision_pairs": [],
                    "roads_targets_exist": False,
                    "errors": [{"error": "invalid_json", "detail": str(e)}],
                    "report": f"invalid_json: {e}",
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
