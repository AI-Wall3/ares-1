import math
R = 5.0
puffer = -3.0
is_krise = puffer >= -R and puffer < 0
is_kollaps = puffer < -R
assert is_krise == True, "Krise bei Puffer=-3.0 (R=5) muss erkannt werden"
assert is_kollaps == False, "Puffer=-3.0 ist kein Kollaps, da er > -R liegt"
print(f"Status: AUTONOME_KRISE (puffer={puffer}, R={R})")
print("Zustandssplitter eliminiert durch Definition der Krise im Bereich [-R, 0)")