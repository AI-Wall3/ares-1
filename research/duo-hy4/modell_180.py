import math

def classify_state(r: float, diff: float, tolerance: float) -> str:
    if r < 0:
        return "OVERFLOW"
    elif abs(diff) >= tolerance:
        return "CRITICAL"
    else:
        return "STABLE"

assert classify_state(-1.0, 0.1, 0.05) == "OVERFLOW"
assert classify_state(10.0, 0.0, 0.05) == "STABLE"
print(f"Test (10, 0.9): {classify_state(10.0, 0.9, 0.05)}")
