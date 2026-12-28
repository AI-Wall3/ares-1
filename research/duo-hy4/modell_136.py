import math

def evaluate_resource(is_critical, resource, required):
    if is_critical:
        return "STABLE" if resource == required else "CRITICAL"
    elif abs(resource - required) <= 0.05 * required:
        return "STABLE"
    else:
        return "CRITICAL"

assert evaluate_resource(True, 10.0, 10.0) == "STABLE"
assert evaluate_resource(True, 10.1, 10.0) == "CRITICAL"
print(evaluate_resource(True, 10.0, 10.0))