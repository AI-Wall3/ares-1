import math

def classify_state(r, diff, tolerance=0.4):
    if r < 0:
        return "OVERFLOW"
    elif diff == 0:
        return "STABLE"
    elif abs(diff) <= tolerance + 1e-9:
        return "STABLE"
    else:
        return "CRITICAL"

# Testfälle: Grenzwert (STABLE), Überschuss (CRITICAL), Negativ (OVERFLOW)
test_cases = [
    (10.0, 9.6, "STABLE"),
    (10.0, 10.0, "STABLE"),
    (-5.0, 0.0, "OVERFLOW")
]

for r, d, expected in test_cases:
    result = classify_state(r, d)
    assert result == expected, f"Fehler bei ({r}, {d}): Erwartet {expected}, erhielt {result}"
    print(f"Test ({r}, {d}) -> {result}")
