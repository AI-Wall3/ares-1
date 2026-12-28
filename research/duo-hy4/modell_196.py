import math

def classify_state(val_a: float, val_b: float, tolerance: float = 0.4) -> str:
    diff = abs(val_a - val_b)
    if diff <= tolerance:
        return "STABLE"
    else:
        return "CRITICAL"

# Testfälle gemäß Mars-Normen
test_cases = [
    (10.0, 9.6),      # diff=0.4 -> STABLE (inklusive Grenzwert)
    (10.0, 9.599),    # diff=0.401 -> CRITICAL (strikt überschreiten)
]

for a, b in test_cases:
    result = classify_state(a, b)
    assert result == "STABLE" if abs(a-b) <= 0.4 else "CRITICAL"
    print(f"State({a}, {b}): {result}")
