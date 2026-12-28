import math

R = 5.0
puffer = -3.0

is_autonome_krise = puffer >= -R and puffer < 0
is_kollaps = puffer <= -R

assert is_autonome_krise == True, "Autonome Krise bei Puffer=-3.0 (R=5) nicht erkannt"
assert is_kollaps == False, "Kollaps bei Puffer=-3.0 (R=5) fälschlicherweise aktiviert"

print(f"Puffer: {puffer}, R: {R}")
print(f"is_autonome_krise: {is_autonome_krise}")
print(f"is_kollaps: {is_kollaps}")