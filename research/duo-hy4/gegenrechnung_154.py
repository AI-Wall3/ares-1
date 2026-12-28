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

assert classify_state(-1, 5) == "OVERFLOW", "Negative Ressourcen müssen OVERFLOW sein"
assert classify_state(0, -1) == "COLLAPSE", "Nullressourcen mit negativer Differenz müssen COLLAPSE sein"
print(f"Test r=-1: {classify_state(-1, 5)} | Test r=0,diff=-1: {classify_state(0, -1)} | Test r=0,diff=1: {classify_state(0, 1)}")