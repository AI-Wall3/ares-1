import math

def classify_status(r, available, required, tolerance):
    # Projekt-Norm: Nur exakte Werte (r=0) sind kritisch für Kollaps
    # Speicherüberlauf-Check bei negativen Werten
    if r < 0:
        return 'OVERFLOW'
    elif r == 0 and (available - required) < 0:
        return 'COLLAPSE'
    elif r == 0 and (available - required) >= 0:
        return 'STABLE'
    else: # r > 0
        diff = available - required
        if diff < tolerance:
            return 'CRITICAL'
        else:
            return 'STABLE'

test_cases = [
    {'r': -1.0, 'available': -5, 'required': 4, 'tolerance': 0.2, 'expected': 'OVERFLOW'}, # r<0 -> OVERFLOW
    {'r': 0.0, 'available': 0, 'required': 0, 'tolerance': 0.2, 'expected': 'STABLE'}, # r=0, diff=0 -> STABLE
    {'r': 0.0, 'available': -1, 'required': 0, 'tolerance': 0.2, 'expected': 'COLLAPSE'}, # r=0, diff<0 -> COLLAPSE
]

for tc in test_cases:
    status = classify_status(tc['r'], tc['available'], tc['required'], tc['tolerance'])
    assert status == tc['expected'], f"Fehler bei {tc}: Erwartet {tc['expected']}, erhalten {status}"
    print(f"Test r={tc['r']}: {status}")