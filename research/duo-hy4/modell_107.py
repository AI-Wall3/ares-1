import math

def calculate_sf(R, P):
    return (R + P) / 4.0

def check_limits(sf):
    critical_limit = abs(sf - (-2.5)) < 1e-9
    alarm_rot = sf < -2.5 - 1e-9
    return critical_limit, alarm_rot

# Testfall R=0, P=-10 (sf=-2.5): CRITICAL_LIMIT=True, ALARM_ROT=False
R, P = 0, -10
sf = calculate_sf(R, P)
crit, alm = check_limits(sf)
assert crit == True and alm == False, "Testfall R=0, P=-10: CRITICAL_LIMIT muss True sein"
print(f"Test R=0, P={P}: sf={sf}, CRITICAL_LIMIT={crit}, ALARM_ROT={alm}")

# Testfall R=0, P=-11 (sf=-2.75): CRITICAL_LIMIT=False, ALARM_ROT=True
R, P = 0, -11
sf = calculate_sf(R, P)
crit, alm = check_limits(sf)
assert crit == False and alm == True, "Testfall R=0, P=-11: ALARM_ROT muss True sein"
print(f"Test R=0, P={P}: sf={sf}, CRITICAL_LIMIT={crit}, ALARM_ROT={alm}")

# Validierung der Formel und Logik
assert abs(sf - (-2.5)) < 1e-9 == crit, "CRITICAL_LIMIT muss Toleranzprüfung sein"
assert sf < -2.5 - 1e-9 == alm, "ALARM_ROT muss strenge Ungleichheit sein"
print("Alle Tests bestanden: Numerische Stabilität und Logik sind korrekt.")