import math
from dataclasses import dataclass

class MarsAgent:
    id: int
    reserve: float
    rate: float
    active_compensation: bool = False
    last_tick: int = 0

global_agents = []
def simulate_resource_drift(time_step):
    global global_agents
    # Dynamische Initialisierung basierend auf Zeitintervall
    if len(global_agents) == 0:
        global_agents = [MarsAgent(i+1, 50.0 - (time_step * 2), 0.1 + (time_step * 0.05)) for i in range(3)]
    
    # Dynamische Berechnung effektiver Toleranz basierend auf Zeitfaktor
    time_factor = min(time_step / 10, 1.0)
    effective_tolerance = sum(a.reserve * a.rate * (1 - time_factor) for a in global_agents)
    threshold = 100
    
    # CRITICAL-Logik: Prüft dynamisch aggregierte Raten über Zeit
    is_critical = (effective_tolerance < threshold) and not any(a.active_compensation for a in global_agents)
    
    assert len(global_agents) == 3, "Agenten müssen global initialisiert sein"
    assert effective_tolerance > 0, "Ressourcenabfall muss über Zeit simuliert werden"
    print(f"Zeit-Takt: {time_step}, Toleranz: {effective_tolerance:.1f}, Kritisch: {is_critical}")

simulate_resource_drift(5)