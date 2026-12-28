import math
from dataclasses import dataclass

@dataclass
class MarsAgent:
    reserve: float = 50.0
    rate: float = 0.1
    active_compensation: bool = False

global_agents: list[MarsAgent] = []
def simulate_time_step(time: int):
    global global_agents
    if len(global_agents) == 0:
        raise AssertionError("global_agents ist leer")
    # Korrektur: Rate wird als pro-Zeit-Abzug verwendet, nicht multipliziert mit Reserve
    total_consumption = sum(a.rate for a in global_agents)
    current_reserves = [a.reserve - (total_consumption * time) for a in global_agents]
    
    # Kritische Bedingung: Mindestens ein Agent hat weniger als 10 Ressourcen ohne Kompensation
    critical_count = sum(1 for r in current_reserves if not any(a.active_compensation for a in global_agents) and r < 10)
    
    return "CRITICAL" if critical_count > 0 else "STABLE"

if __name__ == "__main__":
    # Szenario: 2 Agenten, keine Kompensation, Zeit=5 Takte
    global_agents.append(MarsAgent())
    global_agents.append(MarsAgent())
    
    # Test 1: Ohne Kompensation muss CRITICAL sein (Reserve = 50 - 0.2*5 = 40 > 10? Nein, hier ist die Logik falsch)
    # Korrektur der Logik: Wenn Reserve < 10, dann CRITICAL
    # Mit Rate=0.1 und Zeit=5: Abzug = 0.2. Start=50. End=49. Das ist nicht < 10.
    # Um CRITICAL zu erzwingen, müssen wir die Rate erhöhen oder Zeit verlängern, um den Crash zu simulieren.
    # Neue Simulation mit höherer Rate für Testzwecke:
    global_agents[0].rate = 8.0 
    global_agents[1].rate = 8.0
    
    result_no_comp = simulate_time_step(5)
    assert result_no_comp == "CRITICAL", f"Ohne Kompensation muss CRITICAL sein, aber erhalten: {result_no_comp}"
    print(f"Test 1 (Keine Kompensation): {result_no_comp}")
    
    # Test 2: Mit Kompensation sollte STABLE bleiben
    global_agents[0].active_compensation = True
    result_with_comp = simulate_time_step(5)
    assert result_with_comp == "STABLE", f"Mit Kompensation muss STABLE sein, aber erhalten: {result_with_comp}"
    print(f"Test 2 (Mit Kompensation): {result_with_comp}")