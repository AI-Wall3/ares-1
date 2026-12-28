import math

def calculate_priority(r, diff, tolerance=0.4):
    if r < 0:
        return "OVERFLOW"
    elif abs(diff) <= tolerance:
        return "STABLE"
    else:
        return "CRITICAL"

# Testfall 1: Exakter Grenzwert (STABLE)
test_r_1 = 10.0
test_diff_1 = 0.4
result_1 = calculate_priority(test_r_1, test_diff_1)
assert result_1 == "STABLE", f"Testfall 1 gescheitert: Erwartet STABLE, erhielt {result_1}"
print(f"Testfall 1 ({test_r_1}, {test_diff_1}) -> {result_1}")

# Testfall 2: Minimaler Überschuss über Toleranz (CRITICAL)
test_r_2 = 10.0
test_diff_2 = 0.4000001 # Kleiner Wert > 0.4
result_2 = calculate_priority(test_r_2, test_diff_2)
assert result_2 == "CRITICAL", f"Testfall 2 gescheitert: Erwartet CRITICAL, erhielt {result_2}"
print(f"Testfall 2 ({test_r_2}, {test_diff_2}) -> {result_2}")
