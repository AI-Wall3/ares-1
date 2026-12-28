import math

def classify_state(r: float, diff: float, tolerance: float = 0.1) -> str:
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff < 0:
        return "COLLAPSE"
    elif abs(diff) >= tolerance or (r == 0 and diff > 0):
        return "CRITICAL"
    else:
        return "STABLE"

# Testfälle: (Ressourcen, Diff)
test_cases = [(10, -0.1), (10, 0.9), (0, -0.1), (-5, 0)]
for r, d in test_cases:
    result = classify_state(r, d)
    assert isinstance(result, str), "Ergebnis muss String sein"
    print(f"State({r}, {d}) -> {result}")