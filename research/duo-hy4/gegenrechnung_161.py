import math

def classify_state(r, diff, tolerance=0.1):
    # Projekt-Norm: Kollaps nur bei r=0 UND diff<0 (Verlust)
    # OVERFLOW unabhängig von diff bei r<0
    # CRITICAL nur bei Toleranzüberschreitung oder r=0 mit diff>0 (positiver Verlust)
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff < 0:
        return "COLLAPSE"
    elif abs(diff) > tolerance or (r == 0 and diff > 0):
        return "CRITICAL"
    else:
        return "STABLE"

# Testfall 1: Ressourcen=10, Diff=-0.1 (abs(0.1)==0.1 -> STABLE)
r = 10
diff = -0.1
result = classify_state(r, diff)
assert result == "STABLE", f"Testfall (10, -0.1) muss STABLE sein, got {result}"
print(f"State({r}, {diff}): {result}")

# Testfall 2: Ressourcen=0, Diff=0.5 (positiver Verlust -> CRITICAL)
r = 0
diff = 0.5
result = classify_state(r, diff)
assert result == "CRITICAL", f"Testfall (0, 0.5) muss CRITICAL sein, got {result}"
print(f"State({r}, {diff}): {result}")