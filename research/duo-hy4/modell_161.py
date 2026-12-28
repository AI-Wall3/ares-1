import math

def classify_state(r, diff, tolerance=0.1):
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff < 0:
        return "COLLAPSE"
    elif abs(diff) >= tolerance or (r == 0 and diff > 0):
        return "CRITICAL"
    else:
        return "STABLE"

# Testfall: Ressourcen=10, Diff=-0.1 (abs(0.1)>=0.1 -> CRITICAL)
r = 10
diff = -0.1
result = classify_state(r, diff)
assert result == "CRITICAL", f"Testfall (10, -0.1) muss CRITICAL sein, got {result}"
print(f"State({r}, {diff}): {result}")