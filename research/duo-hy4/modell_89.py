import math
P = -5.0
R = 6.0
sf = (R - P) / 4.0
if sf > 1.0:
    crisis_active = True
else:
    crisis_active = False
assert abs(sf - 0.25) < 1e-6, "Formelberechnung ist fehlerhaft"
assert not crisis_active, "Krise sollte bei sf=0.25 nicht aktiv sein"
print(f"sf={sf:.2f}, crisis_active={crisis_active}")