import math
def classify_state(r: float, diff: float, tolerance: float = 0.05) -> str:
    if r < 0:
        return "OVERFLOW"
    elif abs(diff) >= tolerance:
        return "CRITICAL"
    else:
        return "STABLE"

assert classify_state(-1.0, 0.1) == "OVERFLOW"
assert classify_state(10.0, 0.05) == "CRITICAL"
print(classify_state(10.0, 0.9))