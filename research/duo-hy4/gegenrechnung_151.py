import math

def classify_resource(r, diff, tolerance=0.1):
    # Projekt-Norm: Kollaps nur bei r=0 UND diff<0
    if r == 0 and diff < 0:
        return "COLLAPSE"
    # EXCEPTION: Speicherüberlauf bei negativen Werten (unabhängig von diff)
    elif r < 0:
        return "OVERFLOW"
    # CRITICAL nur bei r>0 mit diff<tolerance
    elif r > 0 and diff < tolerance:
        return "CRITICAL"
    # STABLE sonst (inkl. r=0, diff>=0)
    else:
        return "STABLE"

assert classify_resource(0, -1) == "COLLAPSE", "Kollaps bei r=0/diff<0"
assert classify_resource(-1, 5) == "OVERFLOW", "Overflow bei r<0"
assert classify_resource(0, 0) == "STABLE", "r=0/diff>=0 muss STABLE sein"
print(classify_resource(0, 0))