import math

def classify_state(val_a: float, val_b: float, tolerance: float = 0.4, uncertainty: float = 0.01) -> str:
    diff = abs(val_a - val_b)
    effective_tolerance = tolerance + uncertainty
    if diff <= effective_tolerance:
        return "STABLE"
    else:
        return "CRITICAL"

# Testfälle: Grenzwert (inklusive) und minimaler Überschuss
test_cases = [
    (10.0, 9.6),       # diff=0.4 -> STABLE (mit Puffer)
    (10.0, 9.599),     # diff=0.401 -> CRITICAL
]

for a, b in test_cases:
    result = classify_state(a, b)
    print(f"classify_state({a}, {b}) = '{result}'")

assert classify_state(10.0, 9.6) == "STABLE", "Grenzwertfall muss STABLE sein"
assert classify_state(10.0, 9.599) == "CRITICAL", "Minimaler Überschuss muss CRITICAL sein"
print("Alle Tests bestanden.")