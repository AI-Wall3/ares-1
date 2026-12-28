import math

def classify_status(r, available, required, tolerance):
    diff = available - required
    if r <= 0 and diff < tolerance:
        return 'COLLAPSE'
    elif r <= 0 and diff >= tolerance:
        return 'CRITICAL'
    elif r > 0 and diff >= tolerance:
        return 'STABLE'
    else:
        return 'UNKNOWN'

# Testfälle gemäß Projekt-Norm und B-Korrektur
test_cases = [
    {'r': -1.0, 'available': -5, 'required': 4, 'tolerance': 0.2, 'expected': 'COLLAPSE'}, # r<=0, diff<tol
    {'r': 0.5, 'available': 8, 'required': 7.7, 'tolerance': 0.2, 'expected': 'STABLE'}, # r>0, diff>=tol (0.3>=0.2)
    {'r': -1.0, 'available': -5, 'required': 4.8, 'tolerance': 0.2, 'expected': 'CRITICAL'}, # r<=0, diff>=tol
]

for tc in test_cases:
    status = classify_status(tc['r'], tc['available'], tc['required'], tc['tolerance'])
    assert status == tc['expected'], f"Fehler bei {tc}: Erwartet {tc['expected']}, erhalten {status}"
    print(f"Test r={tc['r']}: {status}")