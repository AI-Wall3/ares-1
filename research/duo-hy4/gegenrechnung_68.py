import math
R = 5.0
puffer = -3.0
CRITICAL_THRESHOLD = -R
# Korrektur: Autonome Krise im Bereich [CRITICAL_THRESHOLD, 0)
is_autonome_krise = puffer >= CRITICAL_THRESHOLD and puffer < 0
assert is_autonome_krise == True, "Puffer -3.0 muss als autonome Krise erkannt werden"
print(f"Krise erkannt: {is_autonome_krise}, Status: {'KRITISCH' if is_autonome_krise else 'STABIL'}")