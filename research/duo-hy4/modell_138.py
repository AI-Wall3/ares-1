import math

def classify_state(resource, required, is_critical, tolerance=0):
    if is_critical:
        if resource < required:
            return "CRITICAL"
        elif resource == required:
            return "STABLE"
        else:
            return "CRITICAL"
    else:
        if abs(resource - required) <= tolerance:
            return "STABLE"
        else:
            return "CRITICAL"

# Testfälle nach Projekt-Norm
assert classify_state(10, 10, True) == "STABLE" # Exakte Gleichheit ist stabil
assert classify_state(9, 10, True) == "CRITICAL" # Mangel löst Kollaps aus
assert classify_state(11, 10, True) == "CRITICAL" # Überschuss ist CRITICAL (nicht STABLE)
assert classify_state(10.5, 10, False, tolerance=0.1) == "STABLE" # Operativ innerhalb Tolerance
print(f"Kritisch exakt: {classify_state(10, 10, True)}")
print(f"Kritisch mangelnd: {classify_state(9, 10, True)}")
print(f"Kritisch ueberschuessig: {classify_state(11, 10, True)}")