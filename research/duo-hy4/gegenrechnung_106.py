import math

def calculate_sf(R, P):
    return (R + P) / 4.0

def check_limits(sf):
    # STRIKTE GLEICHHEITSPRÜFUNG für CRITICAL_LIMIT gemäß Mars-Norm
    critical_limit = sf == -2.5
    # STRENGE UNGLEICHHEIT für ALARM_ROT
    alarm_rot = sf < -2.5
    return critical_limit, alarm_rot

# Testfall 1: R=0, P=-10 -> sf = -2.5 (exakt)
R = 0
P = -10
sf = calculate_sf(R, P)
crit, alm = check_limits(sf)
assert crit == True and alm == False, "Testfall R=0,P=-10 muss exakt CRITICAL_LIMIT ohne ALARM_ROT auslösen"
print(f"SF={sf}, CRITICAL_LIMIT={crit}, ALARM_ROT={alm}")

# Testfall 2: R=0, P=-11 -> sf = -2.75 (exakt unter Grenzwert)
R = 0
P = -11
sf = calculate_sf(R, P)
crit, alm = check_limits(sf)
assert crit == False and alm == True, "Testfall R=0,P=-11 muss CRITICAL_LIMIT ohne ALARM_ROT vermeiden und ALARM_ROT auslösen"
print(f"SF={sf}, CRITICAL_LIMIT={crit}, ALARM_ROT={alm}")