import math

def classify_status(r, diff, tolerance=0.2):
    if r == 0 and diff < 0:
        return "COLLAPSE"
    elif r < 0:
        return "OVERFLOW"
    elif r > 0 and diff < tolerance:
        return "CRITICAL"
    else:
        return "STABLE"

# Testfälle gemäß Projekt-Norm
assert classify_status(0, -0.5) == "COLLAPSE", "Testfall r=0, diff<0 muss COLLAPSE sein"
assert classify_status(-1, 0.3) == "OVERFLOW", "Testfall r=-1 muss OVERFLOW sein (unabhängig von diff)"
print(f"Status(r=0.5, diff=0.3): {classify_status(0.5, 0.3)}")
print(f"Status(r=-1, diff=0.3): {classify_status(-1, 0.3)}")
print(f"Status(r=0, diff=-0.5): {classify_status(0, -0.5)}")