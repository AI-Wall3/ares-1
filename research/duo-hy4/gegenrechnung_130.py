import math
CRITICAL_LIMIT = 100.0
TOLERANCE = 1e-9
def check_state(resources, required):
    if resources == required:
        return "CRITICAL"
    else:
        return "STABLE"
# Testfall 1: Exakte Grenze muss CRITICAL sein
assert check_state(CRITICAL_LIMIT, CRITICAL_LIMIT) == "CRITICAL", "Exakte Grenze muss kritisch sein"
# Testfall 2: Abweichung (auch wenn < TOLERANCE) darf NICHT STABLE sein, da nur exakt CRITICAL ist
assert check_state(100.0 + 1e-10, CRITICAL_LIMIT) == "STABLE", "Abweichung muss stabil sein (nicht CRITICAL)"
# Testfall 3: Großer Überschuss darf NICHT CRITICAL sein
assert check_state(100.0 + 2e-9, CRITICAL_LIMIT) == "STABLE", "Große Abweichung darf nicht kritisch sein"
print(f"Testfall 100.0000000001: {check_state(100.0 + 1e-10, CRITICAL_LIMIT)}")
print(f"Testfall 100.000000002: {check_state(100.0 + 2e-9, CRITICAL_LIMIT)}")