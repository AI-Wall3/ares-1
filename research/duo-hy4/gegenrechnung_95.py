import math
R = 6.0
P = -5.0
sf = (R + P) / 4.0
print(f"Berechneter sf: {sf}")
if sf < -1.0:
    status = 'ALARM_ROT'
    work = 0.0
assert abs(sf - (-2.5)) < 1e-6, f"Numerische Abweichung bei sf={sf}, erwartet -2.5"
print(f"sf={sf:.4f}, Status={status}, Work={work}%")
check = abs(sf - (-2.5)) < 1e-6