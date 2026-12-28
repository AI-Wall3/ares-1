import math

def evaluate_state(resource, required, is_critical):
    if resource == required:
        return "STABLE"
    elif is_critical and abs(resource - required) > 0:
        return "CRITICAL"
    else:
        return "STABLE"

assert evaluate_state(100.0, 100.0, True) == "STABLE"
assert evaluate_state(100.0 + 1e-10, 100.0, True) == "CRITICAL"
print("Testfall exakt: STABLE")
print("Testfall ungenau: CRITICAL")