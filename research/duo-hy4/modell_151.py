import math

def classify_resource(r, diff, tolerance=0.1):
    if r == 0 and diff < 0:
        return "COLLAPSE"
    elif r == 0 and diff >= 0:
        return "CRITICAL"
    elif r < 0:
        return "OVERFLOW"
    elif r > 0 and diff < tolerance:
        return "CRITICAL"
    else:
        return "STABLE"

assert classify_resource(0, -1) == "COLLAPSE", "Kollaps bei r=0/diff<0"
assert classify_resource(-1, 5) == "OVERFLOW", "Overflow bei r<0"
print(classify_resource(0, 0))