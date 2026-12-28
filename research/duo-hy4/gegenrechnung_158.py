import math

def classify_state(r, diff, tolerance=0.1):
    # Projekt-Norm: Kollaps nur bei r=0 UND diff<0 (Verlust)
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff < 0:
        return "COLLAPSE"
    elif r == 0 and diff > 0:
        # Korrektur: Positiver Verlust bei r=0 ist kritisch
        return "CRITICAL"
    elif r >= 0 and abs(diff) >= tolerance:
        # Toleranzüberschreitung nur bei r>0 als CRITICAL
        return "CRITICAL"
    else:
        return "STABLE"

def run_simulation():
    test_cases = [(10, 0.9), (0, -0.5), (-5, 0), (0, 0.1)]
    for r, d in test_cases:
        status = classify_state(r, d)
        print(f"Ressourcen={r}, Diff={d} -> {status}")

run_simulation()
# Assertions zur Validierung der korrigierten Logik
assert classify_state(10, 0.9) == "STABLE", "Testfall (10, 0.9) muss STABLE sein"
assert classify_state(0, -0.5) == "COLLAPSE", "Testfall (0, -0.5) muss COLLAPSE sein"
assert classify_state(0, 0.1) == "CRITICAL", "Testfall (0, 0.1) muss CRITICAL sein (positiver Verlust)"
