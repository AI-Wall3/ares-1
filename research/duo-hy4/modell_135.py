import math

def evaluate_resource(is_critical, resource, required, tolerance=0.01):
    if is_critical and resource != required:
        return "CRITICAL"
    elif not is_critical and abs(resource - required) <= tolerance * required:
        return "STABLE"
    else:
        return "CRITICAL"

assert evaluate_resource(True, 10.0, 10.0) == "CRITICAL" # Exakt kritisch -> CRITICAL (Norm: nur exakt stabil)
assert evaluate_resource(False, 10.1, 10.0) == "STABLE" # Operativ mit Toleranz -> STABLE
print("Teste: Kritisch(10,10)=CRITICAL, Operativ(10.1,10)=STABLE")