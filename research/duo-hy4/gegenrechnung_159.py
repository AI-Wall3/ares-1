import math

def classify_state(r, diff, tolerance=0.1):
    if r < 0:
        return 'OVERFLOW'
    elif r == 0 and diff < 0:
        return 'COLLAPSE'
    elif r == 0 and diff > 0:
        return 'CRITICAL'
    elif r >= 0 and abs(diff) > tolerance:  # Korrektur: strikte Ungleichung
        return 'CRITICAL'
    else:
        return 'STABLE'

# Testfall 1: (10, 0.9) -> diff = -0.1, abs(-0.1) == 0.1 -> STABLE
r, d = 10, -0.1
tolerance = 0.1
result = classify_state(r, d, tolerance)
assert result == 'STABLE', f"Testfall (10, 0.9) muss STABLE sein, got {result}"

# Testfall 2: (10, 0.8) -> diff = -0.2, abs(-0.2) > 0.1 -> CRITICAL
r2, d2 = 10, -0.2
result2 = classify_state(r2, d2, tolerance)
assert result2 == 'CRITICAL', f"Testfall (10, 0.8) muss CRITICAL sein, got {result2}"

# Testfall 3: (0, 0.5) -> r=0, diff>0 -> CRITICAL
r3, d3 = 0, 0.5
result3 = classify_state(r3, d3, tolerance)
assert result3 == 'CRITICAL', f"Testfall (0, 0.5) muss CRITICAL sein, got {result3}"

print(f'Result: {result}, Asserts passed.')