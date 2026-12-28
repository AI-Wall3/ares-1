import math

def calculate_sf(R, P):
    return (R + P) / 4.0

def check_limits(sf):
    critical_limit = abs(sf - (-2.5)) < 1e-9
    alarm_rot = sf < -2.5
    return critical_limit, alarm_rot

R = 0
P = -10
sf = calculate_sf(R, P)
crit, alm = check_limits(sf)
assert crit == True and alm == False, "Testfall R=0,P=-10 muss CRITICAL_LIMIT ohne ALARM_ROT auslösen"
print(f"SF={sf}, CRITICAL_LIMIT={crit}, ALARM_ROT={alm}")