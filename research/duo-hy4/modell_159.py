import math

def classify_state(r, diff, tolerance=0.1):
    if r < 0:
        return 'OVERFLOW'
    elif r == 0 and diff < 0:
        return 'COLLAPSE'
    elif r == 0 and diff > 0:
        return 'CRITICAL'
    elif r >= 0 and abs(diff) >= tolerance:
        return 'CRITICAL'
    else:
        return 'STABLE'

# Testfall: (10, 0.9) -> diff = -0.1, r=10 > 0, abs(-0.1) < 0.1 -> STABLE
r, d = 10, -0.1
tolerance = 0.1
result = classify_state(r, d, tolerance)
assert result == 'STABLE', f"Testfall (10, 0.9) muss STABLE sein, got {result}"
assert classify_state(-5, 0.1, tolerance) == 'OVERFLOW'
print(f'Result: {result}, Asserts passed.')