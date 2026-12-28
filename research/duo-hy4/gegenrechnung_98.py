import math
R = 7.5
P = -10.0
sf = (R + P) / 4.0
# Korrekte numerische Validierung: sf muss exakt -2.5 sein
assert abs(sf - (-2.5)) < 1e-9, f"Numerische Ungenauigkeit bei sf={sf}: Erwartung -2.5"
if sf < -1.0:
    print("ALARM_ROT: Work=0%")
print(f"sf={sf:.6f}, Status={'KOLLAPS' if sf < -1.0 else 'STABIL'}")