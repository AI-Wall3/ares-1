import math

def classify_state(r, expected, tolerance=0.1):
    diff = abs(expected - r)
    if r < 0:
        return 'OVERFLOW'
    elif diff == 0 or diff < tolerance:
        return 'STABLE'
    else:
        return 'CRITICAL'

# Testfälle gemäß Ares1-Spezifikation
assert classify_state(-5.0, 1.0) == 'OVERFLOW', "Negative Ressourcen müssen OVERFLOW sein"
assert classify_state(10.0, 10.0) == 'STABLE', "Exakte Übereinstimmung muss STABLE sein"
assert classify_state(10.0, 15.0) == 'CRITICAL', "Signifikante Abweichung muss CRITICAL sein"
print(f"Testfall (-5.0, 1.0): {classify_state(-5.0, 1.0)}")
print(f"Testfall (10.0, 10.0): {classify_state(10.0, 10.0)}")
print(f"Testfall (10.0, 15.0): {classify_state(10.0, 15.0)}")
