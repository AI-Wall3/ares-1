import math

# Szenario: R=1, ATR_old=6 (Kollaps-Szenario)
R = 1.0
ATR_old = 6.0
Puffer = R - ATR_old

# Korrekte Logik aus Dialog: Wenn Puffer < 0, dann ATR_neu = 0
if Puffer < 0:
    ATR_neu = 0.0
else:
    ATR_neu = max(0, R)

# Validierung der thermodynamischen Grenze
assert Puffer == -5.0, "Puffer muss bei R=1/ATR=6 exakt -5 sein"
assert ATR_neu == 0.0, "ATR muss bei negativem Puffer auf 0 gesetzt werden"
print(f"R={R}, Puffer={Puffer:.1f} -> ATR_{ATR_old}->{ATR_neu}")