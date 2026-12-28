
import json
import sys

def upsert_module(map_state, module_id, x, y, w, h, c):
    if (x < 0 or y < 0 or x + w > map_state["w"] or y + h > map_state["h"]
            or any(module['id'] == module_id for module in map_state["modules"])):
        return False
    new_module = {"id": module_id, "n": "Solarmodule", "x": x, "y": y, "w": w, "h": h, "c": c}
    if any(module['id'] == module_id for module in map_state["modules"]):
        index = next(i for i, m in enumerate(map_state["modules"]) if m["id"] == module_id)
        map_state["modules"][index] = new_module
    else:
        map_state["modules"].append(new_module)
    return True

def add_road(map_state, from_node, to_node):
    if (from_node not in map_state["roads"] and 
            to_node not in map_state["roads"] and
            [from_node, to_node] not in map_state["roads"] and
            [to_node, from_node] not in map_state["roads"]):
        map_state["roads"].append([from_node, to_node])
    return True

def solve(state: dict) -> dict:
    validation = {
        "Kollisionen": False,
        "Bounds": False,
        "Roads": False,
        "ok": False,
        "collision_pairs": [],
        "roads_targets_exist": False,
        "errors": [],
        "report": "",
        "placements": []
    }

    map_state = state

    module_id_a, x_a, y_a = "sol_ext_a", 10, 25
    module_id_b, x_b, y_b = "sol_ext_b", 30, 40

    if not upsert_module(map_state, module_id_a, x_a, y_a, 8, 5, "#d9a441"):
        validation["Kollisionen"] = True
        validation["errors"].append(f"Kollision bei {module_id_a} an Position ({x_a}, {y_a})")
    
    if not upsert_module(map_state, module_id_b, x_b, y_b, 8, 5, "#d9a441"):
        validation["Kollisionen"] = True
        validation["errors"].append(f"Kollision bei {module_id_b} an Position ({x_b}, {y_b})")

    if not add_road(map_state, "sol_ext_a", "hab") or not add_road(map_state, "sol_ext_b", "hab"):
        validation["Roads"] = True
        validation["errors"].append("Fehlende Verbindung zu Hauptbau.")

    validation["ok"] = not (validation["Kollisionen"] or validation["Bounds"])

    if validation["ok"]:
        with open('duo_data/sol_expansion_s1_v3.json', 'w') as f:
            json.dump(map_state, f)
        
        print(json.dumps(validation))
        sys.exit(0)

    else:
        validation["errors"].append("Fehler bei der Platzierung oder Verbindung der Solarmodule.")
        print(json.dumps(validation))
        sys.exit(1)


if __name__ == "__main__":
    state = json.load(sys.stdin)
    solve(state)
