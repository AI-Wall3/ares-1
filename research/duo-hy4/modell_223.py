import math

def init_system():
    global_effective_tolerance = 0.95
    active_compensation_rate = 0.1
    resources = 100

def calculate_critical_threshold():
    return global_effective_tolerance * (1 - active_compensation_rate)

def simulate_ares1():
    init_system()
    threshold = calculate_critical_threshold()
    crash_triggered = False
    if resources < 20 and not active_compensation:
        crash_triggered = True
    assert crash_triggered == False, "CRITICAL darf nur bei kritischem Stand ohne Kompensation auslösen"
    print(f"Toleranz: {threshold:.2f}, Crash ausgelöst: {crash_triggered}")

simulate_ares1()