import math

def classify_state(r, diff, tolerance=0.1):
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff <= 0:
        return "COLLAPSE"
    elif r == 0 and diff > 0:
        return "CRITICAL"
    elif abs(diff) >= tolerance and r >= 0:
        return "CRITICAL"
    else:
        return "STABLE"

# Testfälle: (r, diff)
test_cases = [(10, -0.1), (10, 0.9), (0, 0.5), (-5, 0.2)]
for r, d in test_cases:
    result = classify_state(r, d)
    print(f"State({r}, {d}): {result}")

assert classify_state(10, -0.1) == "CRITICAL", "Testfall (10, -0.1) muss CRITICAL sein"
assert classify_state(10, 0.9) == "CRITICAL", "Testfall (10, 0.9) muss CRITICAL sein"
print("Alle Tests bestanden.")