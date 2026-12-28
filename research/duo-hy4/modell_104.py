import math
R = 0.0
P = -10.0
sf = (R + P) / 4.0
ALARM_ROT = sf < -2.5
CRITICAL_LIMIT = abs(sf - (-2.5)) < 1e-9
assert not ALARM_ROT, "ALARM_ROT sollte bei sf=-2.5 nicht auslösen"
assert CRITICAL_LIMIT, "CRITICAL_LIMIT muss bei sf=-2.5 aktiv sein"
print(f"sf={sf:.6f}, ALARM_ROT={ALARM_ROT}, CRITICAL_LIMIT={CRITICAL_LIMIT}")