import math
CRITICAL_LIMIT = 100.0
TOLERANCE = 1e-9
def check_state(resources, required):
    if resources == required:
        return "CRITICAL"
    elif abs(resources - required) < TOLERANCE:
        return "STABLE"
    else:
        return "CRITICAL"
test_val = 100.0 + 1e-10
assert check_state(test_val, CRITICAL_LIMIT) == "STABLE", "Abweichung unter Toleranz muss stabil sein"
assert check_state(CRITICAL_LIMIT, CRITICAL_LIMIT) == "CRITICAL", "Exakte Grenze muss kritisch sein"
print(f"Testfall {test_val}: {check_state(test_val, CRITICAL_LIMIT)}")