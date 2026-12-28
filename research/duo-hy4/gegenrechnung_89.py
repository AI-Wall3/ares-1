import math
P = -5.0
R = 6.0
# Korrektur: P ist ein Defizit/Verlust, das zur Auslastung addiert wird
sf = (R + abs(P)) / 4.0
if sf > 1.0:
    crisis_active = True
else:
    crisis_active = False
assert abs(sf - 2.75) < 1e-6, "Formelberechnung ist fehlerhaft"
assert crisis_active, "Krise muss bei sf=2.75 aktiv sein"
print(f"sf={sf:.2f}, crisis_active={crisis_active}")