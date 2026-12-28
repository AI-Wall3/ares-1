import math
CRITICAL_LIMIT = 100.0
TOLERANCE = 1e-9

def check_resource_state(resources, required):
    if resources == required:
        return "CRITICAL"
    elif abs(resources - required) < TOLERANCE:
        return "STABLE"
    else:
        return "OPERATIONAL"

assert check_resource_state(100.0, 100.0) == "CRITICAL"
assert check_resource_state(100.0 + 1e-10, 100.0) == "STABLE"
print(f"State: {check_resource_state(100.0, 100.0)}, Tolerant: {check_resource_state(100.0 + 1e-10, 100.0)}")