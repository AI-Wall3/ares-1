import math

def check_resource_state(resources, required, is_critical_param=True, tolerance=1e-9):
    if is_critical_param and resources == required:
        return "CRITICAL"
    elif abs(resources - required) < tolerance:
        return "STABLE"
    else:
        return "CRITICAL"

assert check_resource_state(100.0, 100.0, True) == "CRITICAL"
assert check_resource_state(100.0 + 1e-10, 100.0, True) == "STABLE"
print(f"Testfall exakt: {check_resource_state(100.0, 100.0, True)}, Testfall toleriert: {check_resource_state(100.0 + 1e-10, 100.0, True)}")