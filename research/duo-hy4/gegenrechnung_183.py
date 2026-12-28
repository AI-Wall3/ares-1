import math

def classify_state(r, diff, tolerance):
    if r < 0:
        return "OVERFLOW"
    if diff == 0:
        return "STABLE" # Korrektur: Null-Differenz ist kein Risiko
    if abs(diff) >= tolerance:
        return "CRITICAL"
    return "STABLE"

assert classify_state(-5, 1.0, 0.05) == "OVERFLOW"
assert classify_state(10.0, 0.0, 0.05) == "STABLE" # Korrektur: diff=0 ist STABLE
print(classify_state(10.0, 0.9, 0.05))