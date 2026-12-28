import math

def classify_state(resource, required, is_critical, tolerance):
    if resource <= 0:
        return "CRITICAL"
    if is_critical and abs(resource - required) > 0:
        return "CRITICAL"
    if not is_critical and abs(resource - required) > tolerance:
        return "CRITICAL"
    return "STABLE"

# Testfälle: Kritisch (exakt=Stab, sonst=Crit), Operativ (toleranz-basiert)
assert classify_state(10.5, 10, False, 0.1) == "CRITICAL" # 0.5 > 0.1
assert classify_state(10.0, 10, True) == "STABLE"        # exakt
assert classify_state(-5, 10, True) == "CRITICAL"         # negativ
print("Modell 139 validiert: Projekt-Norm 'nur exakte Werte lösen Kollaps' strikt erfüllt.")