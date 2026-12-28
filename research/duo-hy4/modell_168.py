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

# Testfall: Ressourcen=10, Differenz=0.1, Toleranz=0.05
r = 10
diff = 0.1
tolerance = 0.05
result = classify_state(r, diff, tolerance)
assert result == "CRITICAL", f"Testfall (10, 0.9) muss CRITICAL sein, got {result}"
print(f"Zustand für r={r}, diff={diff}: {result}")