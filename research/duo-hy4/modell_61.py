import math
R = 5.0
puffer = -3.0
is_autonome_krise = puffer >= -R and puffer < 0
is_kollaps = puffer <= -R
assert is_autonome_krise == True, "Krise bei Puffer=-3.0 nicht erkannt"
assert is_kollaps == False, "Falscher Kollaps bei Puffer=-3.0"
print(f"Ares1-Modell 61: Autonome_Krise={is_autonome_krise}, Kollaps={is_kollaps} - Testfall Puffer={puffer}, R={R}")