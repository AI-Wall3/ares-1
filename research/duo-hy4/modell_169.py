import math

def classify_state(r, diff, tolerance=0.05):
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff <= 0:
        return "COLLAPSE"
    elif abs(diff) >= tolerance or (r == 0 and diff > 0):
        return "CRITICAL"
    else:
        return "STABLE"

# Testfall: r=10, diff=0.1, tolerance=0.05
result = classify_state(10, 0.1)
assert result == "CRITICAL", f"Erwartet CRITICAL, got {result}"
print(f"Testfall (10, 0.9) -> {result}")