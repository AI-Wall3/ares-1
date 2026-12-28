import math

def check_critical_limit(workload):
    return abs(workload - 1.0) < 1e-9

def check_alarm_rot(rotation):
    target = 90.0
    return abs(rotation - target) < 1e-9

# Nachrechnung mit Float-Rundungsfehlern
w = 1.0 + 1e-16
r = 90.0 + 1e-16

assert check_critical_limit(w) == True, "CRITICAL_LIMIT muss bei Rundungsfehler auslösen"
assert check_alarm_rot(r) == True, "ALARM_ROT muss Toleranz erlauben"
print(f"CRITICAL_LIMIT({w})={check_critical_limit(w)}, ALARM_ROT({r})={check_alarm_rot(r)}")