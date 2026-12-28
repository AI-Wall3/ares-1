import math
CRITICAL_LIMIT = 1.0
TOLERANCE = 1e-9
def check_state(workload):
    if workload == CRITICAL_LIMIT:
        return 'COLLAPSE'
    elif abs(workload - CRITICAL_LIMIT) < TOLERANCE:
        return 'STABLE'
    else:
        return 'OPERATIONAL'
assert check_state(1.0) == 'COLLAPSE', "Exakte Grenze muss Kollaps auslösen"
assert check_state(1.0 + 1e-10) == 'STABLE', "Abweichung unter Toleranz muss stabil bleiben"
print(f"Testfall 1.0 -> {check_state(1.0)}; Testfall 1.0+1e-10 -> {check_state(1.0 + 1e-10)}")