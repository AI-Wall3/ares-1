import math

global_effective_tolerance = 0.5
simulated_crash = True
active_compensation = False

def check_critical_status():
    global simulated_crash, active_compensation, global_effective_tolerance
    # Korrektur: Toleranz muss explizit geprüft werden
    if not active_compensation and simulated_crash and global_effective_tolerance > 0:
        return True
    return False

def run_simulation():
    global simulated_crash, active_compensation, global_effective_tolerance
    # Szenario 1: Crash ohne Kompensation bei Tolerance > 0 -> CRITICAL
    simulated_crash = True
    active_compensation = False
    assert check_critical_status() == True, "CRITICAL sollte ausgelöst werden"
    print(f"Szenario 1 - Krisenstatus: {check_critical_status()}, Tolerance: {global_effective_tolerance}")
    
    # Szenario 2: Crash mit Kompensation -> KEIN CRITICAL
    simulated_crash = True
    active_compensation = True
    assert check_critical_status() == False, "CRITICAL sollte NICHT ausgelöst werden bei aktiver Kompensation"
    print(f"Szenario 2 - Krisenstatus: {check_critical_status()}, Tolerance: {global_effective_tolerance}")

run_simulation()