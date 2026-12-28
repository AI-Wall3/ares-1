import math
R = 6.0
P = -5.0
sf = (R + P) / 4.0
# Prüfen, ob sf exakt -2.5 ist
assert abs(sf - (-2.5)) < 1e-9, f"Numerischer Fehler: sf={sf}, erwartet -2.5"
# Prüfen der Kollapslogik bei sf < -1.0
if sf < -1.0:
    status = 'ALARM_ROT'
    work_load = 0.0
else:
    status = 'NORMAL'
    work_load = 100.0
# Endgültige Validierung der Formel und Logik
assert abs(sf + 2.5) < 1e-9, "Formel sf=(R+P)/4.0 ist inkorrekt oder sf wurde falsch berechnet"
print(f"sf={sf:.6f}, Status={status}, Work={work_load}")