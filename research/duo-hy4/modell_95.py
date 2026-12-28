import math
R = 6.0
P = -5.0
sf = (R + P) / 4.0
if sf < -1.0:
    status = 'ALARM_ROT'
    work = 0.0
assert abs(sf - (-2.5)) < 1e-6, "Numerische Abweichung bei sf=-2.5"
print(f"sf={sf}, Status={status}, Work={work}%")