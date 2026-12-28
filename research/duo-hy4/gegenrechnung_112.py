import math

def check_critical(sf):
    return abs(sf + 2.5) < 1e-9

def check_alarm(rot):
    return abs(rot - 90.0) < 1e-9

# Testfälle: exakter Kollaps vs. Toleranz
sf_test = -2.5
rot_test = 90.0 + 1e-16
sf_eps = -2.5 + 1e-16

assert check_critical(sf_test), "CRITICAL_LIMIT muss bei sf=-2.5 True sein"
assert not check_critical(sf_eps), "CRITICAL_LIMIT darf bei sf=-2.5+eps False bleiben"
assert check_alarm(rot_test), "ALARM_ROT muss bei Toleranz True sein"

print(f"CRITICAL_LIMIT(s={sf_test})={check_critical(sf_test)}")
print(f"ALARM_ROT(r={rot_test})={check_alarm(rot_test)}")
