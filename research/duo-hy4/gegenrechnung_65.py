import math
R = 5.0
puffer_test = -3.0
# Korrektur: Autonome Krise beginnt bei >= -R und endet vor 0
is_autonome_krise = puffer_test >= -R and puffer_test < 0
# Kollaps tritt nur bei < -R ein
is_kollaps = puffer_test < -R
# Prüfung der Konsistenz zwischen Modell und Schnittstellenlogik
assert is_autonome_krise == True, "Autonome Krise bei P=-3.0 nicht erkannt"
assert is_kollaps == False, "Kollaps bei P=-3.0 fälschlich ausgelöst"
print(f"Puffer={puffer_test}, R={R}: Autonome_Krise={is_autonome_krise}, Kollaps={is_kollaps}")