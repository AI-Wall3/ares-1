import math

def check_critical(sf):
    # Korrektur: Toleranz von 1e-9 zur Vermeidung falscher Negation durch Float-Rundungsfehler
    return abs(sf - (-2.5)) < 1e-9

def check_alarm(rot):
    # Beibehaltung: Strikte Prüfung für Alarm, da hier keine Rundungsunsicherheit kritisch ist
    return rot == 90.0

# Testfälle
assert check_critical(-2.5) == True, "Kollaps muss bei exakt -2.5 ausgelöst werden"
assert check_critical(-2.5 + 1e-16) == True, "Rundungsfehler dürfen Kollaps nicht unterdrücken (Toleranz erforderlich)"
assert check_critical(-2.5 + 1e-8) == False, "Große Abweichung muss Kollaps verhindern"
assert check_alarm(90.0) == True, "Alarm muss bei genau 90 Grad aktiv sein"
assert check_alarm(90.0 + 1e-10) == False, "Alarm darf bei minimaler Abweichung ausbleiben (Strikt)"
print("Numerische Stabilität bestätigt: CRITICAL_LIMIT toleriert, ALARM_ROT strikt.")