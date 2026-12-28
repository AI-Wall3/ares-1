import math

def init_tolerance():
    global global_effective_tolerance
    global_effective_tolerance = 0.95 + (0.05 * len(active_agents))

def check_critical(reserve, rate):
    if not init_tolerance(): return False
    effective = global_effective_tolerance * (1 - rate)
    return effective < 1 and not active_compensation

init_tolerance()
assert global_effective_tolerance > 0.9, "Toleranz muss dynamisch initialisiert sein"
assert check_critical(0.5, 0.2) == False, "Kein Crash bei aktiver Kompensation"
print(f"Krisen-Schwellenkennzahl: {global_effective_tolerance:.2f}, Status: {'STABIL' if not check_critical(0.5, 0.2) else 'CRITICAL'}")