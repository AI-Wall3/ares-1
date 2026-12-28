import math

def classify_state(r, diff, tolerance=0.05):
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff > 0:
        return "CRITICAL"
    elif r == 0 and diff <= 0:
        return "COLLAPSE"
    else:
        if abs(diff) >= tolerance:
            return "CRITICAL"
        else:
            return "STABLE"

assert classify_state(10, 0.9) == "STABLE", "Testfall (10, 0.9) muss STABLE sein, da abs(0.1) < 0.05"
assert classify_state(-5, 0.1) == "OVERFLOW", "Negative Ressourcen müssen OVERFLOW auslösen"
print(f"State(10, 0.9): {classify_state(10, 0.9)}")