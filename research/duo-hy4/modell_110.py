import math

def check_ares1_logic(sf, alarm_rot):
    epsilon = 1e-9
    critical_limit = abs(sf + 2.5) < epsilon and not (sf == -2.5)
    alarm_rot_strict = sf < -2.5
    return critical_limit, alarm_rot_strict

# Testfall: sf=-2.5+1e-16 (numerische Realität), ALARM_ROT=False, CRITICAL_LIMIT=True
test_sf = -2.5 + 1e-16
result = check_ares1_logic(test_sf, False)
assert result[0] == True, "CRITICAL_LIMIT muss bei sf=-2.5+1e-16 True sein"
assert result[1] == False, "ALARM_ROT darf bei sf=-2.5+1e-16 False bleiben"
print(f"Test erfolgreich: sf={test_sf}, CRITICAL_LIMIT={result[0]}, ALARM_ROT={result[1]}")