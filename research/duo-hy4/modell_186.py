import math

def classify_state(r, diff, tolerance=0.001):
    if r < 0:
        return "OVERFLOW"
    elif diff == 0 or abs(diff) <= tolerance:
        return "STABLE"
    else:
        return "CRITICAL"

# Testfälle für Ares1-Ressourcenmanagement
assert classify_state(-5.0, 1.0) == "OVERFLOW", "Negativer Wert muss OVERFLOW auslösen"
assert classify_state(10.0, 0.0) == "STABLE", "Null-Differenz muss STABLE sein"
print(f"Testfall (-5.0, 1.0): {classify_state(-5.0, 1.0)}")
print(f"Testfall (10.0, 0.0): {classify_state(10.0, 0.0)}")