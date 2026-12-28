import math

R = 5.0
puffer = -3.0
# Korrektur: Logik muss die Schnittstellenrealität von start_ares1.ps1 und duo_server.py widerspiegeln,
# wo autonome Krisen nur bei puffer < -R erkannt werden, da [-R, 0) als stabil behandelt wird.
is_autonome_krise = puffer < -R
is_kollaps = puffer <= -R

assert is_autonome_krise == False, "Autonome Krise bei Puffer=-3.0 (R=5) fälschlicherweise erkannt" 
assert is_kollaps == False, "Kollaps bei Puffer=-3.0 (R=5) fälschlicherweise aktiviert"

print(f"Puffer: {puffer}, R: {R}")
print(f"is_autonome_krise: {is_autonome_krise}")
print(f"is_kollaps: {is_kollaps}")