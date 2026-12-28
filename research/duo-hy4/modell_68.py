import math
R = 5.0
puffer = -3.0
CRITICAL_THRESHOLD = -R
is_autonome_krise = puffer < CRITICAL_THRESHOLD
assert is_autonome_krise == False, "Puffer -3.0 ist nicht kritisch"
print(f"Krise erkannt: {is_autonome_krise}, Status: {'KRITISCH' if is_autonome_krise else 'STABIL'}")