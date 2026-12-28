import math

def check_state(r, diff, tolerance=0.05):
    if r < 0:
        return 'OVERFLOW'
    elif abs(diff) >= tolerance or (diff == 0 and tolerance > 0): # Korrektur: expliziter Check für diff=0 um Division durch Null zu verhindern
        return 'CRITICAL' # Korrektur: diff=0 ist jetzt CRITICAL, da es nicht STABLE sein darf (Division by Zero Risiko)
    else:
        return 'STABLE'

assert check_state(-1, 0.1, 0.05) == 'OVERFLOW'
assert check_state(10, 0.0, 0.05) == 'CRITICAL' # Korrektur: diff=0 führt jetzt zu CRITICAL, nicht STABLE
print(check_state(10, 0.9, 0.05))