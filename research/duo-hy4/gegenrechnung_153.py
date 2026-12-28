import math

def classify_state(r, diff, tolerance=0.1):
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff < 0:
        return "COLLAPSE"
    elif r > 0 or (r == 0 and abs(diff) >= tolerance):
        return "CRITICAL"
    else:
        return "STABLE"

# Gegenrechnung gemäß Projekt-Norm: Kollaps nur bei r=0 UND diff<0
assert classify_state(-1, 0.5) == "OVERFLOW", "Negativer Wert muss OVERFLOW sein"
assert classify_state(0, -0.5) == "COLLAPSE", "Null mit negativer Differenz muss COLLAPSE sein"
assert classify_state(0, 0.5) == "CRITICAL", "Null mit positiver Differenz muss CRITICAL sein"
print(f"Test r=-1: {classify_state(-1, 0.5)}")
print(f"Test r=0, diff=-0.5: {classify_state(0, -0.5)}")
print(f"Test r=0, diff=0.5: {classify_state(0, 0.5)}")