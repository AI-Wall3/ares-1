import math

def calculate_sf(r, p):
    return (r + p) / 4.0

def determine_crisis(sf):
    if sf < -1.0:
        return 'COLLAPSE'
    elif sf < 0.0:
        return 'CRITICAL'
    else:
        return 'NORMAL'

def run_simulation():
    r = 6.0
    p = -5.0
    sf = calculate_sf(r, p)
    crisis = determine_crisis(sf)
    work_load = 0.0 if sf < -1.0 else (0.5 if -1.0 <= sf < 0.0 else 1.0)
    assert abs(sf + 2.5) < 1e-6, "SF Berechnung ist fehlerhaft"
    assert crisis == 'COLLAPSE', "Krisenstatus sollte bei sf=-2.5 COLLAPSE sein"
    print(f"R={r}, P={p} -> SF={sf:.2f}, Status={crisis}, WorkLoad={work_load}")

run_simulation()
