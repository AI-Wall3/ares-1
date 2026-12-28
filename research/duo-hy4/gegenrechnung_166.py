import math

def classify_state(r, diff, tolerance):
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff <= 0:
        return "COLLAPSE"
    elif abs(diff) >= tolerance or (r == 0 and diff > 0):
        return "CRITICAL"
    else:
        return "STABLE"

# Testfälle gemäß Projekt-Norm
test_cases = [
    (10, 0.9, 0.1),   # STABLE: Diff < tolerance
    (0, -0.1, 0.1),   # COLLAPSE: r=0 und diff<=0
    (-5, 0.1, 0.1),   # OVERFLOW: r<0
    (0, 0.1, 0.1),    # CRITICAL: r=0 und diff>0
    (10, 0.2, 0.1),   # CRITICAL: abs(diff)>=tolerance
]

for r, d, t in test_cases:
    result = classify_state(r, d, t)
    expected = "STABLE" if (r==10 and d==0.9) else True
    assert result == expected, f"Fehler bei ({r}, {d}): Erwartet {expected}, Got {result}"
    print(f"State({r}, {d}): {result}")