import math

def calculate_sf(R, P):
    return (R + P) / 4.0

def check_critical(sf):
    return abs(sf - (-2.5)) < 1e-9

def check_alarm(sf):
    return sf < -2.5

def run_test():
    R, P = 0, -10
    sf = calculate_sf(R, P)
    is_critical = check_critical(sf)
    is_alarm = check_alarm(sf)
    assert not is_alarm and is_critical, "Testfall R=0, P=-10 muss CRITICAL_LIMIT ohne ALARM_ROT validieren"
    print(f"R={R}, P={P} -> sf={sf:.6f}, Critical={is_critical}, Alarm={is_alarm}")

run_test()
