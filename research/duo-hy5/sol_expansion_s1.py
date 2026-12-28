# FILE: sol_expansion_s1.py
"""Baumeister-Paket: S1 Solarexpansion fuer Dario Solberg.

Liest optional JSON-State von stdin ({"map":..., "modules":[...]}),
faellt sonst auf eingebetteten S1-Ist-Stand zurueck.
Schreibt bei direktem Lauf duo_data/sol_expansion_s1.json und gibt JSON auf stdout aus.
"""

from __future__ import annotations

import json
import os
import sys
from typing import Any


DEFAULT_STATE: dict[str, Any] = {
    "map": {"w": 80, "h": 45},
    "modules": [
        {"id": "hab", "n": "Habitat", "x": 34, "y": 18, "w": 12, "h": 9},
        {"id": "gh", "n": "Gewächshaus", "x": 8, "y": 6, "w": 14, "h": 8},
        {"id": "isru", "n": "ISRU-Anlage", "x": 58, "y": 6, "w": 13, "h": 8},
        {"id": "sol", "n": "Solarfeld", "x": 8, "y": 30, "w": 16, "h": 9},
        {"id": "fab", "n": "Fabrik", "x": 56, "y": 31, "w": 14, "h": 8},
        {"id": "lab", "n": "Labor", "x": 34, "y": 5, "w": 12, "h": 7},
        {"id": "med", "n": "Klinik", "x": 20, "y": 19, "w": 8, "h": 7},
        {"id": "gov", "n": "Rat", "x": 52, "y": 19, "w": 8, "h": 7},
        {"id": "pad", "n": "Landepad", "x": 34, "y": 33, "w": 12, "h": 8},
    ],
}


def _norm_modules(state: dict[str, Any]) -> list[dict[str, Any]]:
    modules = state.get("modules", [])
    out = []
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
    return m["x"] >= 0 and m["y"] >= 0 and m["w"] > 0 and m["h"] > 0 and m["x"] + m["w"] <= map_w and m["y"] + m["h"] <= map_h


def _collides(a: dict[str, Any], b: dict[str, Any]) -> bool:
    return not (
        a["x"] + a["w"] <= b["x"]
        or b["x"] + b["w"] <= a["x"]
        or a["y"] + a["h"] <= b["y"]
        or b["y"] + b["h"] <= a["y"]
    )


def _find_placement(
    spec: dict[str, Any],
    occupied: list[dict[str, Any]],
    map_w: int,
    map_h: int,
    min_x: int,
    min_y: int,
) -> tuple[dict[str, Any] | None, list[dict[str, Any]]]:
    attempts: list[dict[str, Any]] = []
    # Deterministic: preferred position first, then row-major fallback offsets.
    base_x, base_y = int(spec["x"]), int(spec["y"])
    candidates = [(base_x, base_y)]
    for dy in range(0, max(map_h, 1)):
        for dx in range(0, max(map_w, 1)):
            x = min_x + dx
            y = min_y + dy
            if (x, y) != (base_x, base_y):
                candidates.append((x, y))
    seen = set()
    for x, y in candidates:
        if (x, y) in seen:
            continue
        seen.add((x, y))
        cand = {**spec, "x": x, "y": y}
        in_bounds = _bounds_ok(cand, map_w, map_h)
        colliders = [o["id"] for o in occupied if _collides(cand, o)] if in_bounds else []
        attempts.append({"x": x, "y": y, "bounds": in_bounds, "colliders": colliders})
        if in_bounds and not colliders:
            return cand, attempts
        # Keep attempts compact: record only tested points until found; fallback scan can be large,
        # so only log preferred + first 40 misses.
        if len(attempts) >= 41:
            # continue scanning but do not bloat report
            pass
    # Full scan without report bloat: second pass returns first valid.
    for x, y in candidates:
        cand = {**spec, "x": x, "y": y}
        if _bounds_ok(cand, map_w, map_h) and not any(_collides(cand, o) for o in occupied):
            if not any(a["x"] == x and a["y"] == y for a in attempts):
                attempts.append({"x": x, "y": y, "bounds": True, "colliders": [], "note": "selected_in_full_scan"})
            return cand, attempts
    return None, attempts


def solve(state: dict[str, Any] | None = None) -> dict[str, Any]:
    state = state or DEFAULT_STATE
    map_cfg = state.get("map", DEFAULT_STATE["map"])
    map_w = int(map_cfg.get("w", 80))
    map_h = int(map_cfg.get("h", 45))
    modules = _norm_modules(state)
    existing_ids = {m["id"] for m in modules}

    specs = [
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

    actions: list[dict[str, Any]] = []
    placements: list[dict[str, Any]] = []
    errors: list[dict[str, Any]] = []
    occupied = list(modules)

    for spec in specs:
        if spec["id"] in existing_ids:
            errors.append({"id": spec["id"], "error": "duplicate_id", "detail": "Module-ID existiert bereits"})
            continue
        placement, attempts = _find_placement(spec, occupied, map_w, map_h, spec["min_x"], spec["min_y"])
        report = {
            "id": spec["id"],
            "requested": {"x": spec["x"], "y": spec["y"], "w": spec["w"], "h": spec["h"], "min_x": spec["min_x"], "min_y": spec["min_y"]},
            "attempts_logged": attempts[:41],
        }
        if placement is None:
            report["status"] = "failed"
            report["reason"] = "no_collision_free_position"
            errors.append({"id": spec["id"], "error": "no_collision_free_position", "attempts_logged": len(attempts)})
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

    # Validation
    new_modules = [a for a in actions if a.get("type") == "upsert_module"]
    all_modules = occupied
    collisions = []
    for i, a in enumerate(all_modules):
        for b in all_modules[i + 1 :]:
            if _collides(a, b):
                collisions.append([a["id"], b["id"]])
    bounds_ok = all(_bounds_ok(m, map_w, map_h) for m in all_modules)
    roads_ok = all(
        a.get("type") != "set_roads"
        or all(isinstance(r.get("from"), str) and isinstance(r.get("to"), str) and r.get("from") and r.get("to") for r in a.get("add", []))
        for a in actions
    )
    roads_targets_exist = True
    known_ids = {m["id"] for m in all_modules}
    for a in actions:
        if a.get("type") == "set_roads":
            for r in a.get("add", []):
                if r.get("from") not in known_ids or r.get("to") not in known_ids:
                    roads_targets_exist = False

    result = {
        "ticket": "S1/Dario Solberg: Solarmodule",
        "artifact": "duo_data/sol_expansion_s1.json",
        "map": {"w": map_w, "h": map_h},
        "actions": actions,
        "expected_effect": {
            "summary": "Erhöhte Solarreserve/Redundanz bei Staubsturm oder Ausfall; Pufferkapazität steigt.",
            "current_power_sim_pct": 100,
            "model_status": "erfunden/nochnichtbestätigt, im Simulationsmodell zu verifizieren",
            "new_modules": [m["id"] for m in new_modules],
        },
        "validation": {
            "collisions": len(collisions),
            "collision_pairs": collisions,
            "bounds_ok": bounds_ok,
            "roads_ok": roads_ok and roads_targets_exist,
            "roads_targets_exist": roads_targets_exist,
            "new_module_count": len(new_modules),
            "errors": errors,
        },
        "placements": placements,
    }
    return result


def _write_output(result: dict[str, Any], path: str) -> None:
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(result, f, ensure_ascii=False, indent=2)
        f.write("\n")


def main() -> int:
    state = None
    if not sys.stdin.isatty():
        raw = sys.stdin.read().strip()
        if raw:
            try:
                state = json.loads(raw)
            except json.JSONDecodeError as e:
                err = {"error": "invalid_json", "detail": str(e)}
                json.dump(err, sys.stdout, ensure_ascii=False)
                sys.stdout.write("\n")
                return 2
    result = solve(state)
    out_path = os.path.join("duo_data", "sol_expansion_s1.json")
    _write_output(result, out_path)
    json.dump(result, sys.stdout, ensure_ascii=False, indent=2)
    sys.stdout.write("\n")
    return 0 if not result["validation"]["errors"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
