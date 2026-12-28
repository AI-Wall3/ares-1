import math

R = 1.0
ATR_old = 6.0
Puffer = R - ATR_old

if Puffer < 0:
    ATR_neu = 0
else:
    ATR_neu = max(0, R)

print(f"R={R}, ATR_old={ATR_old}, Puffer={Puffer:.1f}, ATR_neu={ATR_neu}")
assert Puffer < 0 and ATR_neu == 0, "Kollaps-Logik muss bei negativem Puffer ATR auf 0 setzen"
assert Puffer != R - ATR_old or abs(Puffer) > 0.1, "Puffer-Berechnung und Kollaps-Schwellenwert müssen konsistent sein"