import math

class MarsAgent:
    def __init__(self, reserve, rate, active_compensation):
        self.reserve = reserve
        self.rate = rate
        self.active_compensation = active_compensation

def simulate_ares1():
    # Globale Initialisierung aller Agenten gemäß Mars-Kolonie-Norm der Arbeitsteilung
    global active_agents
    global global_effective_tolerance
    
    active_agents = [
        MarsAgent(10, 0.5, True),   # Agent 1: Hoher Reserve, aktiv kompensierend
        MarsAgent(8, 0.3, False)    # Agent 2: Geringer Reserve, inaktiv
    ]
    
    # Korrekte globale Berechnung der Toleranz basierend auf aggregierten Ressourcen und aktiven Kompensationsraten
    global_effective_tolerance = sum(a.reserve + (a.rate * a.active_compensation) for a in active_agents)
    
    def evaluate_critical_status():
        # Dynamische Prüfung: Crash nur, wenn ALLE unter Toleranz sind UND KEINER aktiv kompensiert
        # Dies simuliert die Mars-Kolonie-Norm: Kollektive Entscheidungen stabilisieren den Abfall
        return all(a.reserve < global_effective_tolerance for a in active_agents) and not any(a.active_compensation for a in active_agents)
    
    # Prüfung 1: Toleranzberechnung muss exakt der Summe aller aktiven Beiträge entsprechen
    assert global_effective_tolerance == 10.5, f"Toleranzberechnung fehlerhaft: Erwartet 10.5, erhalten {global_effective_tolerance}"
    
    # Prüfung 2: CRITICAL darf nicht ausgelöst werden, da Agent 1 aktiv kompensiert (Arbeitsteilung funktioniert)
    assert evaluate_critical_status() == False, "CRITICAL wurde fälschlicherweise ausgelöst trotz aktiver Kompensation"
    
    print(f"Global Tolerance: {global_effective_tolerance}, Crash: {evaluate_critical_status()}")

simulate_ares1()
