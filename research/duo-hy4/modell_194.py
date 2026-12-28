import math

def classify_state(r, diff, tolerance=0.4):
    if r < 0:
        return "OVERFLOW"
    if abs(diff) <= tolerance:
        return "STABLE"
    return "CRITICAL"

# Testfälle gemäß Mars-Normen und B's Korrektur
test1 = classify_state(10.0, 0.4, 0.4)
test2 = classify_state(10.0, 0.4001, 0.4)
assert test1 == "STABLE", "Grenzwertfall muss STABLE sein"
assert test2 == "CRITICAL", "Minimaler Überschuss muss CRITICAL sein"
print(f"Test (10.0, 0.4): {test1}, Test (10.0, 0.4001): {test2}")