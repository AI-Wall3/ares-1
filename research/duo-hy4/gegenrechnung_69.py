import math
R = 5.0
CRITICAL_THRESHOLD = -R

def check_state(puffer):
    return puffer >= CRITICAL_THRESHOLD and puffer < 0

assert check_state(-3.0) == True, "Krise bei -3.0 erkannt"
assert check_state(-6.0) == False, "Kollaps bei -6.0 nicht als Krise"
print(f"Testfall Puffer={-3.0}: {'KRITISCH' if check_state(-3.0) else 'STABIL'}")
