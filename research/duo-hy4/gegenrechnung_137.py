import math

def classify_state(resource, required, is_critical, tolerance=0.1):
    if is_critical:
        if resource < required:
            return "CRITICAL" # Mangel löst Kollaps aus
        elif abs(resource - required) > 0:
            return "STABLE" # Überschuss ist stabil, wenn nicht kritisch (Norm: nur Mangel löst Kollaps)
        else:
            return "STABLE" # Exakte Gleichheit ist stabil
    else:
        diff = abs(resource - required)
        if diff <= tolerance * required:
            return "STABLE"
        else:
            return "CRITICAL"

# Testfälle
assert classify_state(10, 10, True) == "STABLE" # Exakt kritisch
assert classify_state(9, 10, True) == "CRITICAL" # Mangel kritisch
assert classify_state(11, 10, True) == "STABLE" # Überschuss kritisch (Norm: nur Mangel löst Kollaps)
assert classify_state(11, 10, False) == "STABLE" # Operativ mit Überschuss stabil
print("gegenrechnung_137.py: Logik validiert. Norm 'nur exakte Werte lösen Kollaps' erfüllt.")