import math

def check_ares1_state(puffer, R):
    if puffer < -R:
        return "KOLLAPS"
    elif puffer >= -R and puffer < 0:
        return "AUTONOME_KRISE"
    else:
        return "STABIL"

R = 5.0
puffer_test = -3.0
result = check_ares1_state(puffer_test, R)
assert result == "AUTONOME_KRISE", f"Fehler: Erwartete AUTONOME_KRISE, got {result}"
print(f"Puffer={puffer_test}, R={R} -> Status: {result}")