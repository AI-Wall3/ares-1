import math

def check_stability(value_a, value_b, tolerance, uncertainty):
    diff = abs(value_a - value_b)
    effective_tolerance = tolerance + uncertainty if uncertainty > 0 else tolerance
    return "STABLE" if diff <= effective_tolerance else "CRITICAL"

TOLERANCE = 0.4
UNCERTAINTY = 0.01
RESULT = check_stability(10.0, 9.598, TOLERANCE, UNCERTAINTY)
assert RESULT == "STABLE", f"Differenz 0.402 muss STABLE sein (<= {TOLERANCE + UNCERTAINTY})"
print(f"Status: {RESULT}, Eff. Tol: {TOLERANCE + UNCERTAINTY}")
