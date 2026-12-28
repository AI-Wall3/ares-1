import math

global_effective_tolerance = 0.5
active_compensation = False
simulated_crash = True
compensation_rate = 0.8

def check_critical():
    global global_effective_tolerance, active_compensation, simulated_crash, compensation_rate
    tolerance_check = global_effective_tolerance < 1
    no_compensation = not active_compensation or (global_effective_tolerance * (1 - compensation_rate)) >= 1
    return simulated_crash and tolerance_check and no_compensation

assert check_critical() == True, "CRITICAL ausgelöst korrekt bei fehlender Kompensation"
assert global_effective_tolerance < 1, "Toleranzschwelle muss kritisch sein"
print(f"Status: {'KRISE' if check_critical() else 'STABIL'} | Tolerance: {global_effective_tolerance} | ActiveComp: {active_compensation}")