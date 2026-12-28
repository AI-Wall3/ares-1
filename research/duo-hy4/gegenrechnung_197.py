import math

def classify_state(val_a: float, val_b: float, tolerance: float = 0.4, uncertainty: float = 0.01) -> str:
    diff = abs(val_a - val_b)
    effective_tolerance = tolerance + uncertainty
    if diff <= effective_tolerance:
        return "STABLE"
    else:
        return "CRITICAL"

# Testfälle: Grenzwert (inklusive), minimaler Überschuss und kritischer Puffer
test_cases = [
    (10.0, 9.6),       # diff=0.4 -> STABLE (mit Puffer)
    (10.0, 9.598),     # diff=0.402 -> CRITICAL (Überschreitung von 0.41)
    (10.0, 9.39),      # diff=0.61 -> CRITICAL
]

for a, b in test_cases:
    result = classify_state(a, b)
    print(f"classify_state({a}, {b}) = '{result}'")

assert classify_state(10.0, 9.6) == "STABLE", "Grenzwertfall muss STABLE sein"
assert classify_state(10.0, 9.598) == "CRITICAL", "Minimaler Überschuss (diff > tolerance + uncertainty) muss CRITICAL sein"
print("Alle Tests bestanden.")