import math

def check_critical(workload):
    return abs(workload - 1.0) < 1e-9

def check_alarm_rot(rotation):
    target = 0.5
    return abs(rotation - target) < 1e-9

if __name__ == "__main__":
    sf = -2.5 + 1e-16
    w = 1.0 + 1e-9
    r = 0.5 + 1e-10
    target = 0.5
    assert check_critical(sf) == False, "Kollaps muss nicht ausgelöst werden"
    assert check_alarm_rot(r) == True, "Rotation darf toleriert werden"
    print(f"CRITICAL_LIMIT: {check_critical(sf)} | ALARM_ROT: {check_alarm_rot(r)}")