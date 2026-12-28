import math

def classify_state(r, diff, tolerance=0.05):
    if r < 0:
        return "OVERFLOW"
    elif diff == 0 or abs(diff) < tolerance:
        return "STABLE"
    else:
        return "CRITICAL"

assert classify_state(10.0, 0.0) == "STABLE", "Testfall (10.0, 0.0) muss STABLE sein"
assert classify_state(-5.0, 1.0) == "OVERFLOW", "Negative Ressourcenwerte müssen OVERFLOW auslösen"
print(f"Zustand (10.0, 0.0): {classify_state(10.0, 0.0)}")
print(f"Zustand (-5.0, 1.0): {classify_state(-5.0, 1.0)}")