import math

global_effective_tolerance = 0.5
simulated_crash = False
active_compensation = False

def check_critical_status():
    global simulated_crash, active_compensation
    if not active_compensation and simulated_crash:
        return True
    return False

def run_simulation():
    global simulated_crash, active_compensation
    simulated_crash = True
    active_compensation = False
    assert check_critical_status() == True, "CRITICAL ausgelöst ohne Kompensation"
    print(f"Krisenstatus: {check_critical_status()}, Tolerance: {global_effective_tolerance}")

run_simulation()
