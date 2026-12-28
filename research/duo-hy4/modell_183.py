import math

def classify_state(r, diff, tolerance):
    if r < 0:
        return "OVERFLOW"
    if abs(diff) >= tolerance or diff == 0:
        return "CRITICAL"
    return "STABLE"

assert classify_state(-5, 1.0, 0.05) == "OVERFLOW"
assert classify_state(10.0, 0.0, 0.05) == "CRITICAL"
print(classify_state(10.0, 0.9, 0.05))