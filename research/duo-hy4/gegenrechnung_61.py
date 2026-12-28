import math
R = 5.0
puffer = -3.0
# Korrektur: Autonome Krise nur ab puffer < -R, Kollaps bei puffer <= -R
is_autonome_krise = puffer < -R
is_kollaps = puffer <= -R
assert is_autonome_krise == False, "Falsche autonome Krise bei Puffer=-3.0 (sollte stabil sein)"
assert is_kollaps == False, "Falscher Kollaps bei Puffer=-3.0"
print(f"Gegenrechnung 61: Autonome_Krise={is_autonome_krise}, Kollaps={is_kollaps} - Testfall Puffer={puffer}, R={R}")