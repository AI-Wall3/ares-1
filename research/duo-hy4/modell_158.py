import math

def classify_state(r, diff, tolerance=0.1):
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff < 0:
        return "COLLAPSE"
    elif r >= 0 and abs(diff) >= tolerance:
        return "CRITICAL"
    else:
        return "STABLE"

def run_simulation():
    test_cases = [(10, 0.9), (0, -0.5), (-5, 0)]
    for r, d in test_cases:
        status = classify_state(r, d)
        print(f"Ressourcen={r}, Diff={d} -> {status}")

run_simulation()
assert classify_state(10, 0.9) == "STABLE"
assert classify_state(0, -0.5) == "COLLAPSE"