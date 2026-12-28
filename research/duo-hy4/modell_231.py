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
    for a in global_agents:
        a.reserve -= a.rate * time
        if not a.active_compensation and a.reserve < 10:
            return "CRITICAL"
    effective_tolerance = sum(a.reserve * a.rate * (1 - min(time / 10, 1.0)) for a in global_agents)
    return "STABLE" if effective_tolerance > 0 else "CRITICAL"

if __name__ == "__main__":
    global_agents.append(MarsAgent())
    result = simulate_time_step(5)
    assert result == "CRITICAL", "Ressourcenabfall ohne Kompensation muss CRITICAL auslösen"
    print(f"Ergebnis nach 5 Takt: {result}")