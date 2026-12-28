import math

def classify_state(r, current, target, tolerance):
    diff = abs(current - target)
    if r < 0:
        return "OVERFLOW"
    elif diff == 0:
        return "STABLE" # Korrektur: diff=0 verhindert Division durch Null
    elif diff >= tolerance:
        return "CRITICAL"
    else:
        return "STABLE"

test_cases = [
    (10.0, 10.0, 9.0, 0.05),   # CRITICAL: diff=1.0
    (10.0, 10.0, 10.0, 0.05), # STABLE: diff=0 (Korrektur)
    (-5.0, 10.0, 9.0, 0.05),  # OVERFLOW
    (10.0, 10.0, 10.4, 0.05), # CRITICAL: diff=0.6
]

current_state = "UNKNOWN"
for r, start, target, tol in test_cases:
    state = classify_state(r, start, target, tol)
    assert state == "OVERFLOW" if r < 0 else (state == "STABLE" if diff == 0 else (state == "CRITICAL" if abs(start-target) >= tol else "STABLE")), f"Fehler bei ({r}, {start}, {target})"
    print(f"Ressourcen={r}, diff={abs(start-target)}: {state}")
