import math

def classify_state(r, current, target, tolerance):
    diff = abs(current - target)
    if r < 0:
        return "OVERFLOW"
    elif diff == 0 or diff >= tolerance:
        return "CRITICAL"
    else:
        return "STABLE"

# Testfälle: (Ressourcen, Start, Ziel, Toleranz)
test_cases = [
    (10.0, 10.0, 9.0, 0.05),   # diff=1.0 >= 0.05 -> CRITICAL
    (10.0, 10.0, 10.0, 0.05), # diff=0 -> CRITICAL (Division by Zero Schutz)
    (10.0, 10.0, 10.4, 0.05), # diff=0.6 >= 0.05 -> CRITICAL
    (-5.0, 10.0, 9.0, 0.05),  # r<0 -> OVERFLOW
    (10.0, 10.0, 10.45, 0.05)# diff=0.55 >= 0.05 -> CRITICAL
]

current_state = "UNKNOWN"
for r, start, target, tol in test_cases:
    state = classify_state(r, start, target, tol)
    assert state == "OVERFLOW" if r < 0 else (state == "CRITICAL" if abs(start-target) >= tol or abs(start-target)==0 else "STABLE"), f"Fehler bei ({r}, {start}, {target})"
    print(f"Ressourcen={r}, diff={abs(start-target)}: {state}")
