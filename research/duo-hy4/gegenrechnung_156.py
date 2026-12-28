import math

def classify_state(r, diff, tolerance=0.1):
    # Projekt-Norm: Nur exakte Werte erlauben Kollaps bei r=0 UND diff<0
    # OVERFLOW ist unabhängig von diff, wenn r<0
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff < 0:
        return "COLLAPSE"
    elif r == 0 and abs(diff) >= tolerance:
        # Positiver Verlust bei Nullressourcen ist kritisch
        return "CRITICAL"
    elif r > 0 and abs(diff) >= tolerance:
        # Toleranzüberschreitung bei positiven Ressourcen ist kritisch
        return "CRITICAL"
    else:
        return "STABLE"

test_cases = [
    (-1, 0.5),           # r<0 -> OVERFLOW
    (0, -0.05),          # r=0, diff<0 -> COLLAPSE
    (10, 0.9),           # r>0, abs(diff)<tolerance -> STABLE
    (0, 0.05),           # r=0, abs(diff)>=tolerance -> CRITICAL
    (10, -0.15),         # r>0, abs(diff)>=tolerance -> CRITICAL
]

for r, diff in test_cases:
    state = classify_state(r, diff)
    print(f"r={r}, diff={diff} -> {state}")

assert classify_state(-1, 0.5) == "OVERFLOW"
assert classify_state(10, 0.9) == "STABLE"
print("Alle Tests bestanden.")