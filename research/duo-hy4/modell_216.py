import math
from typing import Dict

class Ares1Model:
    global_effective_tolerance = 50.0
    active_compensation = False
    simulated_crash = True
    res_diff = 75.0
    is_collective_decision_active = False

def run_validation():
    if simulated_crash and res_diff > global_effective_tolerance and not (active_compensation or is_collective_decision_active):
        return "CRITICAL"
    return "NORMAL"

assert Ares1Model.global_effective_tolerance == 50.0, "Globale Initialisierung fehlgeschlagen"
result = run_validation()
print(f"Status: {result}")