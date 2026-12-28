import math

def classify_resource(r, expected, tolerance=0.05):
    diff = expected - r
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff < 0:
        return "COLLAPSE"
    elif (r >= 0 and abs(diff) >= tolerance) or (r == 0 and diff > 0):
        return "CRITICAL"
    else:
        return "STABLE"

assert classify_resource(10, 0.9) == "STABLE", "Testfall (10, 0.9) muss STABLE sein, da Diff unter Toleranz liegt"
assert classify_resource(0, 0.1) == "CRITICAL", "Testfall (0, 0.1) muss CRITICAL sein, da r=0 und diff>0"
print(classify_resource(10, 0.9))
