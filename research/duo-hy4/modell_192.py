import math

def calculate_priority(r, diff, tolerance=0.4):
    if r < 0:
        return "OVERFLOW"
    elif abs(diff) <= tolerance:
        return "STABLE"
    else:
        return "CRITICAL"

# Testfall (10.0, 9.6) -> diff=0.4, tolerance=0.4
test_r = 10.0
test_diff = 0.4
result = calculate_priority(test_r, test_diff)
assert result == "STABLE", f"Erwartet STABLE, erhielt {result}"
print(f"Testfall ({test_r}, {test_diff}) -> {result}")