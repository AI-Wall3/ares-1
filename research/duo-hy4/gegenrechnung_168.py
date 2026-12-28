import math

def classify_state(r, diff, tolerance):
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff <= 0:
        return "COLLAPSE"
    elif abs(diff) >= tolerance or (r == 0 and diff > 0):
        return "CRITICAL"
    else:
        return "STABLE"

# Testfall 1: Ressourcen=10, Differenz=0.1, Toleranz=0.05
r = 10
diff = 0.1
tolerance = 0.05
result = classify_state(r, diff, tolerance)
assert result == "STABLE", f"Testfall (10, 0.9) muss STABLE sein, got {result}"
print(f"Zustand für r={r}, diff={diff}: {result}")

# Testfall 2: Ressourcen=-5 (OVERFLOW-Check)
r = -5
diff = 100
tolerance = 0.05
result = classify_state(r, diff, tolerance)
assert result == "OVERFLOW", f"Testfall r<0 muss OVERFLOW sein, got {result}"
print(f"Zustand für r={r}, diff={diff}: {result}")