import math

global_effective_tolerance = 0.5
active_compensation = False
simulated_crash = True
compensation_rate = 0.8
resource_deficit = 0.3

def check_critical():
    global global_effective_tolerance, active_compensation, simulated_crash, compensation_rate, resource_deficit
    # Korrekte Mars-Kolonie-Norm: CRITICAL nur wenn Ressourcen kritisch UND keine Kompensation stattfindet
    tolerance_check = global_effective_tolerance < 1
    no_compensation = not active_compensation or (global_effective_tolerance * (1 - compensation_rate)) >= 1
    # Korrektur: Crash wird nur ausgelöst, wenn aktiver Ausgleich nicht ausreicht
    crash_triggered = simulated_crash and resource_deficit > 0 and not active_compensation
    return tolerance_check and no_compensation and crash_triggered

assert check_critical() == True, "CRITICAL ausgelöst korrekt bei fehlender Kompensation und Defizit"
assert global_effective_tolerance < 1, "Toleranzschwelle muss kritisch sein"
print(f"Status: {'KRISE' if check_critical() else 'STABIL'} | Tolerance: {global_effective_tolerance} | ActiveComp: {active_compensation}")