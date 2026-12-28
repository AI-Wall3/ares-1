import math
R = 0.0
P = -10.0
sf = (R + P) / 4.0
ALARM_ROT = False
CRITICAL_LIMIT = False
if sf <= -2.5:
    ALARM_ROT = True
if abs(sf - (-2.5)) < 1e-9:
    CRITICAL_LIMIT = True
assert abs(sf - (-2.5)) < 1e-6, "Numerische Abweichung vom Kollaps-Punkt"
print(f"sf={sf:.10f}, ALARM_ROT={ALARM_ROT}, CRITICAL_LIMIT={CRITICAL_LIMIT}")