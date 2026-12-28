import math

# Ares1 Labor HY4 - Modell 103: Numerische Stabilität & Zustände
R = 0.0
P = -10.0
sf = (R + P) / 4.0

def check_critical_limit(sf):
    return abs(sf - (-2.5)) < 1e-9

def check_alarm_rot(sf):
    return sf < -2.5

# Testfall: R=0, P=-10 -> sf = -2.5 exakt
assert check_critical_limit(sf), "CRITICAL_LIMIT sollte bei sf=-2.5 aktiv sein"
assert not check_alarm_rot(sf), "ALARM_ROT sollte bei sf=-2.5 NICHT aktiv sein"
print(f"sf={sf:.6f}: CRITICAL_LIMIT={'OK' if check_critical_limit(sf) else 'FAIL'}, ALARM_ROT={'OK' if check_alarm_rot(sf) else 'FAIL'}")