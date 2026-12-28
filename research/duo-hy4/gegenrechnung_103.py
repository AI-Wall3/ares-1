import math

# Ares1 Labor HY4 - Gegenrechnung 103: Numerische Exaktheit & Zustände
R = 0.0
P = -10.0
sf = (R + P) / 4.0

# Korrektur der Regel: CRITICAL_LIMIT muss exakt -2.5 sein, keine Toleranz
def check_critical_limit(sf):
    return sf == -2.5

# ALARM_ROT bleibt bei strikter Unterschreitung
def check_alarm_rot(sf):
    return sf < -2.5

# Testfall 1: R=0, P=-10 -> sf = -2.5 exakt (Grenze)
assert check_critical_limit(sf), "CRITICAL_LIMIT muss bei sf=-2.5 aktiv sein"
assert not check_alarm_rot(sf), "ALARM_ROT darf bei sf=-2.5 NICHT aktiv sein"
print(f"Test 1 [R=0, P=-10]: sf={sf} -> CRITICAL_LIMIT={'OK' if check_critical_limit(sf) else 'FAIL'}, ALARM_ROT={'OK' if check_alarm_rot(sf) else 'FAIL'}")

# Testfall 2: R=0, P=-11 -> sf = -2.75 (Unterschreitung)
R2 = 0.0
P2 = -11.0
sf2 = (R2 + P2) / 4.0
assert not check_critical_limit(sf2), "CRITICAL_LIMIT muss bei sf=-2.75 inaktiv sein"
assert check_alarm_rot(sf2), "ALARM_ROT muss bei sf<-2.5 aktiv sein"
print(f"Test 2 [R=0, P=-11]: sf={sf2} -> CRITICAL_LIMIT={'OK' if check_critical_limit(sf2) else 'FAIL'}, ALARM_ROT={'OK' if check_alarm_rot(sf2) else 'FAIL'}")
