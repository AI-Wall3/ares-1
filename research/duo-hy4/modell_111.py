import math

def check_critical(sf):
    return sf == -2.5

def check_alarm(rot):
    return rot < 90.0

# Testfälle
sf_test = -2.5
rot_test = 89.9

assert check_critical(sf_test) == True, "CRITICAL_LIMIT muss bei exakt -2.5 aktiv sein"
assert check_critical(-2.5 + 1e-16) == False, "CRITICAL_LIMIT darf bei Float-Fehler nicht auslösen"
assert check_alarm(rot_test) == True, "ALARM_ROT bleibt unter Grenzwert"

print(f"CRITICAL_LIMIT (sf={sf_test}): {check_critical(sf_test)}")
print(f"ALARM_ROT (rot={rot_test}): {check_alarm(rot_test)}")