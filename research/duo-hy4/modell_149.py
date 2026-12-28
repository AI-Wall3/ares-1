import math

def classify_status(r, diff, tolerance):
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff < 0:
        return "COLLAPSE"
    elif r > 0 and diff < tolerance:
        return "CRITICAL"
    else:
        return "STABLE"

# Testfälle gemäß Projekt-Norm
assert classify_status(0.5, 0.3, 0.2) == "STABLE", "Testfall r=0.5 muss STABLE sein"
assert classify_status(-1, 0.5, 0.2) == "OVERFLOW", "Testfall r=-1 muss OVERFLOW sein"
assert classify_status(0, -0.1, 0.2) == "COLLAPSE", "Testfall r=0, diff<0 muss COLLAPSE sein"
print(f"Status(r=0.5): {classify_status(0.5, 0.3, 0.2)}")
print(f"Status(r=-1): {classify_status(-1, 0.5, 0.2)}")
print(f"Status(r=0, diff=-0.1): {classify_status(0, -0.1, 0.2)}")