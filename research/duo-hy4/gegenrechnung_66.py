import math
R = 5.0
puffer = -3.0
is_krise = puffer >= -R and puffer < 0
assert is_krise == True, "Krise bei Puffer=-3.0 erkannt"
print(f"Status: {'KRITISCH' if is_krise else 'STABIL'} | Kollaps: {puffer <= -R}")
