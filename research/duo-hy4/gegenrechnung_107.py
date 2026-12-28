import math

def calculate_sf(R, P):
    return (R + P) / 4.0

def check_limits(sf):
    # CRITICAL_LIMIT: Toleranzprüfung um exakte -2.5 zu erkennen
    critical_limit = abs(sf - (-2.5)) < 1e-9
    # ALARM_ROT: Strengere Ungleichheit für Werte unter dem Limit
    alarm_rot = sf < -2.5 - 1e-9
    return critical_limit, alarm_rot

# Szenario 1: Grenzwert genau erreicht (sf = -2.5)
R, P = 0, -10
sf = calculate_sf(R, P)
crit, alm = check_limits(sf)
assert crit == True and alm == False, "Szenario 1: CRITICAL_LIMIT muss True sein, ALARM_ROT False"
print(f"Test R=0, P={P}: sf={sf}, CRITICAL_LIMIT={crit}, ALARM_ROT={alm}")

# Szenario 2: Unter dem Grenzwert (sf = -2.75)
R, P = 0, -11
sf = calculate_sf(R, P)
crit, alm = check_limits(sf)
assert crit == False and alm == True, "Szenario 2: CRITICAL_LIMIT muss False sein, ALARM_ROT True"
print(f"Test R=0, P={P}: sf={sf}, CRITICAL_LIMIT={crit}, ALARM_ROT={alm}")

# Validierung der Formeln
assert abs(sf - (-2.5)) < 1e-9 == crit, "CRITICAL_LIMIT muss Toleranzprüfung sein"
assert sf < -2.5 - 1e-9 == alm, "ALARM_ROT muss strenge Ungleichheit sein"
print("Alle Tests bestanden: Numerische Stabilität und Logik sind korrekt.")