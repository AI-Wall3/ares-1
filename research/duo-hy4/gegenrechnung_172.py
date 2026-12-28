import math

def classify_state(r, diff, tolerance=0.05):
    if r < 0:
        return "OVERFLOW"
    elif r == 0:
        if diff <= 0:
            return "COLLAPSE"
        else:
            return "CRITICAL"
    else:
        if abs(diff) >= tolerance:
            return "CRITICAL"
        else:
            return "STABLE"

# Testfälle für Mars-Sandbox
assert classify_state(10, 0.9) == "CRITICAL", "Testfall (10, 0.9) muss CRITICAL sein, da abs(0.1) > 0.05"
assert classify_state(-5, 0.1) == "OVERFLOW", "Negative Ressourcenwerte lösen OVERFLOW aus"
print("Gegenrechnung 172 abgeschlossen")