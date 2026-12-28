import math
def classify_state(r: float, diff: float, tolerance: float = 0.05) -> str:
    if r < 0:
        return "OVERFLOW"
    elif abs(diff) >= tolerance:
        return "CRITICAL"
    else:
        return "STABLE"

assert classify_state(10, 0.4) == "CRITICAL", "Testfall (10, 0.4) muss CRITICAL sein"
assert classify_state(-5, 0.1) == "OVERFLOW", "Negativer Wert muss OVERFLOW auslösen"
print(f"State(10, 0.4): {classify_state(10, 0.4)}")
print(f"State(-5, 0.1): {classify_state(-5, 0.1)}")