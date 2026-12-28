import math

def calculate_status(r, diff, tolerance):
    # Projekt-Norm: Kollaps nur bei r <= 0 UND kritischer Mangel (diff < tolerance)
    # STABLE nur bei r > 0 UND akzeptabler Mangel (diff >= tolerance)
    if r <= 0 and diff < tolerance:
        return 'COLLAPSE'
    elif r > 0 and diff >= tolerance:
        return 'STABLE'
    elif r <= 0 and diff >= tolerance:
        return 'CRITICAL'
    else:
        return 'UNKNOWN'

def check_overflow(value):
    # Speicherüberlauf nur bei mathematischem -inf
    if value == -math.inf:
        return True
    return False

# Testfälle basierend auf Projekt-Norm: r=0.5 (STABLE), r=-1.0 (COLLAPSE)
r = 0.5; diff = 0.3; tolerance = 0.2
status = calculate_status(r, diff, tolerance)
assert status == 'STABLE', f"Expected STABLE for r={r}, got {status}"

r = -1.0; diff = -0.5; tolerance = 0.2
status = calculate_status(r, diff, tolerance)
assert status == 'COLLAPSE', f"Expected COLLAPSE for r={r}, got {status}"

print(f"Test r=0.5: {status}")
print(f"Test r=-1.0: {status}")