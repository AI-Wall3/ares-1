import math

R = 5.0
puffer = -3.0
# Korrektur: Die Schnittstellenlogik (start_ares1.ps1, duo_server.py) ignoriert [-R, 0)
# Daher muss die Krisenerkennung explizit den physikalischen Zustand abbilden,
# unabhängig von der Server-Aktion, um den Splitter zu schließen.
is_autonome_krise = puffer >= -R and puffer < 0
is_kollaps = puffer <= -R

assert is_autonome_krise == True, "Autonome Krise bei Puffer=-3.0 muss erkannt werden"
assert is_kollaps == False, "Kollaps bei Puffer=-3.0 darf nicht ausgelöst werden"
print(f"Puffer: {puffer}, R: {R}")
print(f"is_autonome_krise: {is_autonome_krise}")
print(f"is_kollaps: {is_kollaps}")