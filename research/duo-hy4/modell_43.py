import math

# Parameter für Ares1 Sandbox (Geschlossenes System)
R = 1.0          # Ressourcenbestand
ATR_old = 6.0    # Aktueller Arbeitsdruck
Puffer = R - ATR_old

# Korrektur nach B: ATR auf R setzen, wenn Puffer < 0
if Puffer < 0:
    ATR_neu = 0.0
else:
    ATR_neu = max(0, R)

# Validierung der thermodynamischen Grenze
assert Puffer < 0, "Puffer muss negativ sein für Kollaps-Szenario"
assert ATR_neu == 0.0, "ATR muss bei negativen Puffer auf 0 gesetzt werden"
print(f"R={R}, Puffer={Puffer:.1f} -> ATR_{old}->{ATR_neu}")