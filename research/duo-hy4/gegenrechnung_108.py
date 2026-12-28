import math

def calculate_sf(R, P):
    return (R + P) / 4.0

def check_limits(sf):
    epsilon = 1e-9
    critical_limit = abs(sf - (-2.5)) < epsilon
    alarm_rot = sf < -2.5 - epsilon
    return critical_limit, alarm_rot

# Testfall R=0, P=-10 -> sf=-2.5 (CRITICAL_LIMIT=True, ALARM_ROT=False)
sf_test = calculate_sf(0, -10)
crit, alarm = check_limits(sf_test)
assert crit == True and alarm == False, "Grenzwertfehler bei sf=-2.5"

# Testfall R=0, P=-11 -> sf=-2.75 (CRITICAL_LIMIT=False, ALARM_ROT=True)
sf_test2 = calculate_sf(0, -11)
crit2, alarm2 = check_limits(sf_test2)
assert crit2 == False and alarm2 == True, "Alarmfehler bei sf=-2.75"

print(f"sf={sf_test:.6f}, CRITICAL_LIMIT={crit}, ALARM_ROT={alarm}")
print(f"sf={sf_test2:.6f}, CRITICAL_LIMIT={crit2}, ALARM_ROT={alarm2}")