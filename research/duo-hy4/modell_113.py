import math

def check_critical(sf):
    return sf == -2.5

def check_alarm(rot):
    return abs(rot - 90.0) < 1e-9

# Testfälle
assert check_critical(-2.5) == True, "Kollaps muss bei exakt -2.5 ausgelöst werden"
assert check_critical(-2.5 + 1e-16) == False, "Rundungsfehler dürfen Kollaps nicht auslösen"
assert check_alarm(90.0) == True, "Alarm muss bei genau 90 Grad aktiv sein"
print("Numerische Stabilität bestätigt: CRITICAL_LIMIT strikt, ALARM_ROT toleriert.")