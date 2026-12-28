import math

# Globaler Zustand der Kolonie
active_agents = 3
active_compensation_rate = 0.15
reserve = 0.8
rate = 0.2

# Dynamische Toleranzberechnung basierend auf Arbeitsteilung (NORM)
def init_tolerance():
    global global_effective_tolerance
    # Korrektur: Toleranz steigt mit der Anzahl aktiver Agenten (Arbeitsteilung)
    global_effective_tolerance = 0.95 + (0.05 * active_agents)
    return True

def check_critical(reserve, rate):
    if not init_tolerance(): return False
    # Bereinigte Reserve durch Kompensation anpassen
    adjusted_reserve = reserve + (rate * active_compensation_rate)
    effective = global_effective_tolerance * adjusted_reserve
    # CRITICAL nur wenn bereinigt kritisch UND keine funktionierende Kompensation vorliegt
    return effective < 1 and not active_compensation

# Szenario 1: Hohe Arbeitsteilung, Kompensation aktiv (Soll stabil bleiben)
assert init_tolerance(), "Toleranz muss initialisiert sein"
assert check_critical(reserve=0.8, rate=0.2) == False, "Kein Crash bei aktiver Kompensation und hoher Toleranz"

# Szenario 2: Keine Arbeitsteilung (nur 1 Agent), Kompensation aus (Soll CRITICAL)
active_agents = 1
active_compensation_rate = 0.0
assert init_tolerance(), "Toleranz muss neu initialisiert sein"
assert check_critical(reserve=0.9, rate=0.1) == True, "CRITICAL bei fehlender Kompensation und niedriger Toleranz"

print(f"Krisen-Schwellenkennzahl: {global_effective_tolerance:.2f}, Status: {'STABIL' if not check_critical(reserve=0.8, rate=0.2) else 'CRITICAL'}")