import math

# Ares1 Labor HY4 - Modell 46
# Korrektur: Thermodynamische Realität bei Puffer < 0
R = 1.0
ATR_old = 6.0
Puffer = R - ATR_old  # -5.0

if Puffer < 0:
    ATR_neu = 0.0
else:
    ATR_neu = max(0, R)

print(f"R={R}, ATR_old={ATR_old}, Puffer={Puffer:.1f}")
print(f"ATR_neu={ATR_neu:.1f} (Kollaps: {ATR_neu==0})")
assert Puffer < 0 and ATR_neu == 0.0, "ATR muss bei negativem Puffer auf 0 gesetzt werden"
assert abs(Puffer) > 4.9, "Puffer-Berechnung ist fehlerhaft"
print("Validierung: Thermodynamischer Kollaps simuliert korrekt.")