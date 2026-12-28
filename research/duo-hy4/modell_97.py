import math
R = 6.0
P = -5.0
sf = (R + P) / 4.0
if sf < -1.0:
    status = 'ALARM_ROT'
    work = 0
assert abs(sf - (-2.5)) < 1e-9, "Numerische Abweichung bei sf=-2.5"
assert status == 'ALARM_ROT' and work == 0, "Kollapslogik fehlgeschlagen"
print(f"sf={sf}, status={status}, work={work}")