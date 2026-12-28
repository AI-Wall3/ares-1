import math

def classify_status(r, diff, tolerance=0.2):
    # Projekt-Norm: Kollaps nur bei r=0 UND diff<0
    if r == 0 and diff < 0:
        return "COLLAPSE"
    # OVERFLOW nur bei r<0 (unabhängig von diff), aber nicht COLLAPSE
    elif r < 0:
        return "OVERFLOW"
    # CRITICAL nur bei r>0 und diff<tolerance
    elif r > 0 and diff < tolerance:
        return "CRITICAL"
    # STABLE sonst (inkl. r=0 mit diff>=0)
    else:
        return "STABLE"

# Testfälle gemäß Projekt-Norm
assert classify_status(0, -0.5) == "COLLAPSE", "Testfall r=0, diff<0 muss COLLAPSE sein"
assert classify_status(-1, 0.3) == "OVERFLOW", "Testfall r=-1 muss OVERFLOW sein (unabhängig von diff)"
print(f"Status(r=0.5, diff=0.3): {classify_status(0.5, 0.3)}")
print(f"Status(r=-1, diff=0.3): {classify_status(-1, 0.3)}")
print(f"Status(r=0, diff=-0.5): {classify_status(0, -0.5)}")
print(f"Status(r=0, diff=0.1): {classify_status(0, 0.1)}") # Kritischer Testfall
