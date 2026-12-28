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

assert classify_resource(10, 0.9) == "CRITICAL", "Testfall (10, 0.9) muss CRITICAL sein"
assert classify_resource(-5, 10) == "OVERFLOW", "Negativer Ressourcenwert muss OVERFLOW sein"
print(classify_resource(10, 0.9))