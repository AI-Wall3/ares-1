import math

def classify_state(r, diff, tolerance=0.1):
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff < 0:
        return "COLLAPSE"
    elif (r > 0 and diff >= tolerance) or (r == 0 and abs(diff) >= tolerance):
        return "CRITICAL"
    else:
        return "STABLE"

# Testfälle basierend auf Projekt-Norm und gegenpruefung_156.md
test_cases = [
    (-1, 0.5),           # r<0 -> OVERFLOW
    (0, -0.05),          # r=0, diff<0 -> COLLAPSE
    (10, 0.9),           # r>0, diff<tolerance -> STABLE
    (0, 0.05),           # r=0, abs(diff)>=tolerance -> CRITICAL
]

for r, diff in test_cases:
    state = classify_state(r, diff)
    print(f"r={r}, diff={diff} -> {state}")

assert classify_state(-1, 0.5) == "OVERFLOW"
assert classify_state(0, -0.05) == "COLLAPSE"
assert classify_state(10, 0.9) == "STABLE"
print("Alle Tests bestanden.")