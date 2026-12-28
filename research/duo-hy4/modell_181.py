import math

def check_state(r, diff, tolerance=0.05):
    if r < 0:
        return 'OVERFLOW'
    elif abs(diff) >= tolerance:
        return 'CRITICAL'
    else:
        return 'STABLE'

assert check_state(-1, 0.1, 0.05) == 'OVERFLOW'
assert check_state(10, 0.0, 0.05) == 'STABLE'
print(check_state(10, 0.9, 0.05))