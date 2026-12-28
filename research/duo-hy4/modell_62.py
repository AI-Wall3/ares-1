import math

# Ares1 Labor HY4 - Modell 62
R = 5.0
puffer = -3.0

# Logik nach Korrektur B-02
is_autonome_krise = puffer < -R
is_kollaps = puffer <= -R

assert is_autonome_krise == True, "Puffer=-3.0 muss als autonome Krise erkannt werden"
assert is_kollaps == False, "Puffer=-3.0 darf keinen Kollaps anzeigen"

print(f"Status: {'AUTONOME_KRISE' if is_autonome_krise else 'NORMAL'} | {'KOLLAPS' if is_kollaps else 'STABIL'}")