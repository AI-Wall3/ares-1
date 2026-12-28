import math
TOLERANCE = 0.4
def classify_priority(r, diff):
    if r < 0:
        return "OVERFLOW"
    elif abs(diff) <= TOLERANCE:
        return "STABLE"
    else:
        return "CRITICAL"
assert classify_priority(10.0, 9.6) == "STABLE", "Grenzwertfall muss STABLE sein"
assert classify_priority(10.0, 9.599) == "CRITICAL", "Minimaler Überschuss muss CRITICAL sein"
print(f"Test (10.0, 9.6): {classify_priority(10.0, 9.6)} | Test (10.0, 9.599): {classify_priority(10.0, 9.599)}")