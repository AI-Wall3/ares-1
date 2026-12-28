# FILE: duo_data/test_gov_redesign_s1.py
"""Audit-Tests für gov_redesign_s1 Artefakt.

Prüft duo_data/gov_redesign_s1.json gegen aktuellen Weltzustand:
- Schema, validation.ok==true, actions_count>0
- Bounds 80x45
- ratsplatz kollisionsfrei gegen Ist-Module
- Road hab-gov vorhanden
- gov-Styling (#e8a33d, Label enthält "Rat")
- Idempotenz: gleiche Ops zweimal -> kein zweiter ratsplatz, keine Duplikat-Road

Ausgabe: PASS/FAIL je Check, Exit 1 bei Fehler.
"""

from __future__ import annotations

import json
import os
import sys
from typing import Any

HERE = os.path.dirname(os.path.abspath(__file__))
JSON_PATH = os.path.join(HERE, "gov_redesign_s1.json")

# Aktueller Weltzustand [sim] - aus LAGEBERICHT S3 / Aktuelle Welt
CURRENT_STATE: dict[str, Any] = {
    "map": {"w": 80, "h": 45},  # Spec-Bounds
    "modules": [
        {"id": "hab", "n": "Habitat", "x": 34, "y": 18, "w": 12, "h": 9, "c": "#b98a62"},
        {"id": "gh", "n": "Gewächshaus", "x": 8, "y": 6, "w": 14, "h": 8, "c": "#9cb07a"},
        {"id": "isru", "n": "ISRU-Anlage", "x": 58, "y": 6, "w": 13, "h": 8, "c": "#9baec4"},
        {"id": "sol", "n": "Solarfeld", "x": 8, "y": 30, "w": 16, "h": 9, "c": "#e8a33d"},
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
    "zones": [],
    "decor": [],
}


def load_artifact(path: str = JSON_PATH) -> dict[str, Any]:
    with open(path, "r", encoding="utf-8") as f:
        data = json.load(f)
    if not isinstance(data, dict):
        raise ValueError("artifact root must be object")
    return data


def in_bounds(x: int, y: int, w: int, h: int, mw: int, mh: int) -> bool:
    return x >= 0 and y >= 0 and w > 0 and h > 0 and x + w <= mw and y + h <= mh


def collides(a: dict[str, Any], b: dict[str, Any]) -> bool:
    return not (
        int(a["x"]) + int(a["w"]) <= int(b["x"])
        or int(b["x"]) + int(b["w"]) <= int(a["x"])
        or int(a["y"]) + int(a["h"]) <= int(b["y"])
        or int(b["y"]) + int(b["h"]) <= int(a["y"])
    )


def _norm_road(r: Any) -> tuple[str, str] | None:
    if isinstance(r, (list, tuple)) and len(r) >= 2:
        a, b = str(r[0]), str(r[1])
        return (a, b) if a <= b else (b, a)
    if isinstance(r, dict) and "from" in r and "to" in r:
        a, b = str(r["from"]), str(r["to"])
        return (a, b) if a <= b else (b, a)
    return None


def road_exists(roads: list[Any], a: str, b: str) -> bool:
    target = _norm_road([a, b])
    for r in roads:
        if _norm_road(r) == target:
            return True
    return False


def get_ratsplatz_zone(artifact: dict[str, Any]) -> dict[str, Any] | None:
    zone = artifact.get("target", {}).get("zone")
    if isinstance(zone, dict) and zone.get("id") == "ratsplatz":
        return zone
    for a in artifact.get("actions", []):
        if isinstance(a, dict) and a.get("type") == "define_zone" and a.get("id") == "ratsplatz":
            return a
    return None


def check_schema(artifact: dict[str, Any]) -> tuple[bool, str]:
    errors: list[str] = []
    for key in ("ticket", "artifact", "map", "target", "actions", "validation"):
        if key not in artifact:
            errors.append(f"missing:{key}")
    if not isinstance(artifact.get("actions"), list):
        errors.append("actions:not_list")
    if not isinstance(artifact.get("validation"), dict):
        errors.append("validation:not_object")
    if not isinstance(artifact.get("target"), dict):
        errors.append("target:not_object")
    amap = artifact.get("map", {})
    if not isinstance(amap, dict) or "w" not in amap or "h" not in amap:
        errors.append("map:missing_w_h")
    actions = artifact.get("actions", [])
    for i, a in enumerate(actions):
        if not isinstance(a, dict):
            errors.append(f"action[{i}]:not_object")
            continue
        if not isinstance(a.get("type"), str) or not a.get("type"):
            errors.append(f"action[{i}]:missing_type")
    val = artifact.get("validation", {})
    if isinstance(val, dict) and "actions_count" in val and isinstance(actions, list):
        if val.get("actions_count") != len(actions):
            errors.append(f"actions_count_mismatch:{len(actions)}!={val.get('actions_count')}")
    return (len(errors) == 0), ("ok" if not errors else "; ".join(errors))


def check_validation_ok(artifact: dict[str, Any]) -> tuple[bool, str]:
    val = artifact.get("validation")
    if not isinstance(val, dict):
        return False, "validation_not_object"
    ok = val.get("ok")
    if ok is True:
        return True, "ok==true"
    return False, f"ok=={ok!r}"


def check_actions_count(artifact: dict[str, Any]) -> tuple[bool, str]:
    actions = artifact.get("actions")
    if not isinstance(actions, list):
        return False, "actions_not_list"
    n = len(actions)
    return (n > 0), f"count={n}"


def check_bounds_80x45(artifact: dict[str, Any]) -> tuple[bool, str]:
    amap = artifact.get("map", {})
    mw, mh = amap.get("w"), amap.get("h")
    errors: list[str] = []
    if mw != 80 or mh != 45:
        errors.append(f"map_not_80x45:{mw}x{mh}")
    zone = get_ratsplatz_zone(artifact)
    if not isinstance(zone, dict):
        errors.append("ratsplatz_missing")
    else:
        try:
            zx, zy, zw, zh = int(zone["x"]), int(zone["y"]), int(zone["w"]), int(zone["h"])
            if not in_bounds(zx, zy, zw, zh, 80, 45):
                errors.append(f"ratsplatz_oob:{zx},{zy},{zw},{zh}")
        except Exception as e:
            errors.append(f"ratsplatz_bad_rect:{e}")
    for i, a in enumerate(artifact.get("actions", [])):
        if not isinstance(a, dict):
            continue
        if all(k in a for k in ("x", "y", "w", "h")) and a.get("type") not in ("paint_terrain",):
            try:
                x, y, w, h = int(a["x"]), int(a["y"]), int(a["w"]), int(a["h"])
                if not in_bounds(x, y, w, h, 80, 45):
                    errors.append(f"action[{i}]_oob:{a.get('type')}")
            except Exception:
                pass
    return (len(errors) == 0), ("ok" if not errors else "; ".join(errors))


def check_ratsplatz_collision_free(artifact: dict[str, Any], state: dict[str, Any]) -> tuple[bool, str]:
    zone = get_ratsplatz_zone(artifact)
    if not isinstance(zone, dict):
        return False, "ratsplatz_missing"
    zr = {"x": int(zone["x"]), "y": int(zone["y"]), "w": int(zone["w"]), "h": int(zone["h"])}
    colliders = []
    for m in state.get("modules", []):
        mr = {"x": int(m["x"]), "y": int(m["y"]), "w": int(m["w"]), "h": int(m["h"]), "id": m.get("id")}
        if collides(zr, mr):
            colliders.append(str(m.get("id")))
    if colliders:
        return False, "colliders:" + ",".join(sorted(colliders))
    return True, "ok"


def check_road_hab_gov(artifact: dict[str, Any], state: dict[str, Any]) -> tuple[bool, str]:
    roads = list(state.get("roads", []))
    for a in artifact.get("actions", []):
        if isinstance(a, dict) and a.get("type") == "set_roads":
            for r in a.get("add", []) or []:
                roads.append(r)
    if road_exists(roads, "hab", "gov"):
        return True, "ok"
    return False, "missing_road:hab-gov"


def check_gov_styling(artifact: dict[str, Any]) -> tuple[bool, str]:
    color_ok = False
    label_ok = False
    target_gov = artifact.get("target", {}).get("gov", {})
    if isinstance(target_gov, dict):
        if str(target_gov.get("c", "")).lower() == "#e8a33d":
            color_ok = True
        if "rat" in str(target_gov.get("n", "")).lower():
            label_ok = True
    for a in artifact.get("actions", []):
        if not isinstance(a, dict):
            continue
        if a.get("id") == "gov":
            if str(a.get("c", "")).lower() == "#e8a33d":
                color_ok = True
            if "rat" in str(a.get("n", "")).lower():
                label_ok = True
    errors = []
    if not color_ok:
        errors.append("missing_color:#e8a33d")
    if not label_ok:
        errors.append("missing_label_contains_Rat")
    return (len(errors) == 0), ("ok" if not errors else "; ".join(errors))


def apply_ops(state: dict[str, Any], actions: list[dict[str, Any]]) -> dict[str, Any]:
    zones = [dict(z) for z in state.get("zones", []) if isinstance(z, dict)]
    road_set = set()
    for r in state.get("roads", []):
        nr = _norm_road(r)
        if nr:
            road_set.add(nr)
    modules = [dict(m) for m in state.get("modules", []) if isinstance(m, dict)]

    for a in actions:
        if not isinstance(a, dict):
            continue
        at = a.get("type")
        if at == "define_zone":
            zid = str(a.get("id", ""))
            idx = None
            for i, z in enumerate(zones):
                if str(z.get("id")) == zid:
                    idx = i
                    break
            obj = {k: a[k] for k in ("id", "n", "x", "y", "w", "h", "kind") if k in a}
            if idx is None:
                zones.append(obj)
            else:
                zones[idx].update(obj)
        elif at == "set_roads":
            for r in a.get("add", []) or []:
                nr = _norm_road(r)
                if nr:
                    road_set.add(nr)
            for r in a.get("remove", []) or []:
                nr = _norm_road(r)
                if nr and nr in road_set:
                    road_set.remove(nr)
        elif at == "recolor_module":
            for m in modules:
                if m.get("id") == a.get("id"):
                    if "c" in a:
                        m["c"] = a["c"]
                    if "n" in a:
                        m["n"] = a["n"]
        elif at == "applyModuleSpec":
            for m in modules:
                if m.get("id") == a.get("id"):
                    for k in ("tier", "generatorType", "type"):
                        if k in a:
                            m[k] = a[k]
        elif at == "setModuleAsset":
            for m in modules:
                if m.get("id") == a.get("id") and "assetId" in a:
                    m["assetId"] = a["assetId"]

    return {"modules": modules, "roads": [list(r) for r in sorted(road_set)], "zones": zones}


def check_idempotency(artifact: dict[str, Any], state: dict[str, Any]) -> tuple[bool, str]:
    actions = artifact.get("actions", [])
    if not isinstance(actions, list) or not actions:
        return False, "no_actions"
    s1 = apply_ops(state, actions)
    s2 = apply_ops(s1, actions)
    errors: list[str] = []

    z1 = [z for z in s1.get("zones", []) if z.get("id") == "ratsplatz"]
    z2 = [z for z in s2.get("zones", []) if z.get("id") == "ratsplatz"]
    if len(z1) != 1:
        errors.append(f"ratsplatz_count_after_first:{len(z1)}")
    if len(z2) != 1:
        errors.append(f"ratsplatz_count_after_second:{len(z2)}")

    rg1 = sum(1 for r in s1.get("roads", []) if _norm_road(r) == _norm_road(["hab", "gov"]))
    rg2 = sum(1 for r in s2.get("roads", []) if _norm_road(r) == _norm_road(["hab", "gov"]))
    if rg1 != 1:
        errors.append(f"hab_gov_after_first:{rg1}")
    if rg2 != 1:
        errors.append(f"hab_gov_after_second:{rg2}")

    zids1 = sorted(str(z.get("id")) for z in s1.get("zones", []))
    zids2 = sorted(str(z.get("id")) for z in s2.get("zones", []))
    if zids1 != zids2:
        errors.append("zone_ids_changed")
    roads1 = sorted(_norm_road(r) for r in s1.get("roads", []) if _norm_road(r))
    roads2 = sorted(_norm_road(r) for r in s2.get("roads", []) if _norm_road(r))
    if roads1 != roads2:
        errors.append("roads_changed")

    return (len(errors) == 0), ("ok" if not errors else "; ".join(errors))


def run_checks(artifact: dict[str, Any], state: dict[str, Any]) -> list[tuple[str, bool, str]]:
    return [
        ("schema", *check_schema(artifact)),
        ("validation_ok", *check_validation_ok(artifact)),
        ("actions_count", *check_actions_count(artifact)),
        ("bounds_80x45", *check_bounds_80x45(artifact)),
        ("ratsplatz_collision_free", *check_ratsplatz_collision_free(artifact, state)),
        ("road_hab_gov", *check_road_hab_gov(artifact, state)),
        ("gov_styling", *check_gov_styling(artifact)),
        ("idempotency", *check_idempotency(artifact, state)),
    ]


def main() -> int:
    try:
        artifact = load_artifact(JSON_PATH)
    except Exception as e:
        print(f"FAIL schema: cannot_load_artifact: {e}")
        return 1

    checks = run_checks(artifact, CURRENT_STATE)
    all_ok = True
    for name, ok, detail in checks:
        print(f"{'PASS' if ok else 'FAIL'} {name}: {detail}")
        if not ok:
            all_ok = False
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
