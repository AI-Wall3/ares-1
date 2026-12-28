import math

def classify_state(r: float, diff: float, tolerance: float = 0.4) -> str:
    if r < 0:
        return 'OVERFLOW'
    elif diff == 0 or abs(diff) <= tolerance:
        return 'STABLE'
    else:
        return 'CRITICAL'

assert classify_state(-5.0, 1.0, 0.4) == 'OVERFLOW', "Negative Ressourcen müssen OVERFLOW auslösen"
assert classify_state(10.0, 0.5, 0.4) == 'STABLE', "Kleine Abweichungen unter Toleranz sind STABLE"
print(f"Test (10.0, 0.5): {classify_state(10.0, 0.5, 0.4)}")
print(f"Test (-5.0, 1.0): {classify_state(-5.0, 1.0, 0.4)}")