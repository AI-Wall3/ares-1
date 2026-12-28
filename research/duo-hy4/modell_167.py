import math

def classify_state(r: float, diff: float, tolerance: float = 0.05) -> str:
    if r < 0:
        return "OVERFLOW"
    elif abs(diff) >= tolerance or (r == 0 and diff > 0):
        return "CRITICAL"
    elif r == 0 and diff <= 0:
        return "COLLAPSE"
    else:
        return "STABLE"

# Testfall: r=10, diff=0.1 (abs(0.1) >= 0.05 -> CRITICAL)
test_r = 10.0
test_diff = 0.1
test_tol = 0.05
result = classify_state(test_r, test_diff, test_tol)
assert result == "CRITICAL", f"Testfall (10, 0.1) muss CRITICAL sein, got {result}"
print(f"State(r={test_r}, diff={test_diff}): {result}")
