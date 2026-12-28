import math

# Ares1 Sandbox: Ressourcen (R) und Produktion (P)
R = 6.0
P = -5.0

# Korrektur von A: Defizit reduziert verfügbare Ressourcen durch Addition des negativen Werts
sf = (R + P) / 4.0

# Krisenbedingung: sf < 0.0 bedeutet Kollaps/Krise
if sf < 0.0:
    crisis_active = True
else:
    crisis_active = False

assert sf == -2.5, f"Formel sf=(R+P)/4.0 muss -2.5 ergeben, berechnet: {sf}"
assert crisis_active == True, "Bei sf=-2.5 muss eine Krise aktiv sein"

print(f"Ressourcen: {R}, Produktion: {P}")
print(f"Auslastungsfaktor (sf): {sf}")
print(f"Krise aktiviert: {crisis_active}")