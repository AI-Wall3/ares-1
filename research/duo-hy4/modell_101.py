import math
R = 0.0
P = -10.0
sf = (R + P) / 4.0
if sf == -2.5:
    status = "CRITICAL_LIMIT"
    work_pct = 0.0
elif sf < -2.5:
    status = "ALARM_ROT"
    work_pct = 0.0
else:
    status = "OPERATIONAL"
    work_pct = max(0, sf * 4)
assert abs(sf - (-2.5)) < 1e-9, "Kollaps-Grenzwert nicht erreicht"
print(f"sf={sf}, status={status}, work={work_pct}%")