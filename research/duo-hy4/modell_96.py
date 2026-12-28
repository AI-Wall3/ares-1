import math
R = 6.0
P = -5.0
sf = (R + P) / 4.0
assert abs(sf - (-2.5)) < 1e-6, "Numerische Abweichung bei sf=-2.5"
if sf < -1.0:
    status = 'ALARM_ROT'
    work_load = 0.0
print(f"sf={sf:.6f}, Status={status}, Work={work_load}")