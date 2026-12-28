import math

def classify_status(r, diff, tolerance):
    # Projekt-Norm: Kollaps nur bei exakter Nullressource mit negativer Differenz
    if r == 0 and diff < 0:
        return "COLLAPSE"
    # Speicherüberlauf nur bei negativer Ressource mit nicht-negativer Differenz
    elif r < 0 and diff >= 0:
        return "OVERFLOW"
    # Kritisch nur bei positiver Ressource mit zu kleiner Differenz
    elif r > 0 and diff < tolerance:
        return "CRITICAL"
    else:
        return "STABLE"

# Testfälle gemäß Projekt-Norm (unabhängige Rechenvorgänge)
assert classify_status(0.5, 0.3, 0.2) == "STABLE", "Testfall r=0.5 muss STABLE sein"
assert classify_status(-1, 0.5, 0.2) == "OVERFLOW", "Testfall r=-1 mit diff>=0 muss OVERFLOW sein"
assert classify_status(0, -0.1, 0.2) == "COLLAPSE", "Testfall r=0, diff<0 muss COLLAPSE sein"
print(f"Status(r=0.5): {classify_status(0.5, 0.3, 0.2)}")
print(f"Status(r=-1): {classify_status(-1, 0.5, 0.2)}")
print(f"Status(r=0, diff=-0.1): {classify_status(0, -0.1, 0.2)}")