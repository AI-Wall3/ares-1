import math

def classify_state(r, diff, tolerance=0.05):
    # Projekt-Norm: Kollaps nur bei r=0 UND diff<=0, OVERFLOW bei r<0, CRITICAL nur bei r=0 UND diff>0, STABLE sonst
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff <= 0:
        return "COLLAPSE"
    elif r == 0 and diff > 0:
        return "CRITICAL"
    else:
        return "STABLE"

# Testfall (10, 0.9) -> diff = 0.1
r = 10
diff = 0.1
state = classify_state(r, diff)
assert state == "STABLE", f"Testfall (10, 0.9) muss STABLE sein, aber wurde als {state} klassifiziert"
print(f"Zustand für r={r}, diff={diff}: {state}")

# Testfall (0, -0.5) -> COLLAPSE
r2 = 0
diff2 = -0.5
state2 = classify_state(r2, diff2)
assert state2 == "COLLAPSE", f"Testfall (0, -0.5) muss COLLAPSE sein, aber wurde als {state2} klassifiziert"
print(f"Zustand für r={r2}, diff={diff2}: {state2}")

# Testfall (-1, 0.1) -> OVERFLOW
r3 = -1
diff3 = 0.1
state3 = classify_state(r3, diff3)
assert state3 == "OVERFLOW", f"Testfall (-1, 0.1) muss OVERFLOW sein, aber wurde als {state3} klassifiziert"
print(f"Zustand für r={r3}, diff={diff3}: {state3}")
