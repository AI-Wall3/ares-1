import math
R = 0.0
P = -10.0
sf = (R + P) / 4.0
assert abs(sf - (-2.5)) < 1e-9, "Numerische Abweichung bei sf=-2.5"
if sf < -2.5:
    Work = 0
    status = "ALARM_ROT"
elif sf == -2.5:
    Work = 0
    status = "CRITICAL_LIMIT"
else:
    Work = sf * 4
    status = "NORMAL"
print(f"sf={sf:.6f}, Work={Work}, {status}")