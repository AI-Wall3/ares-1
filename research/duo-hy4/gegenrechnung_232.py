import math
from dataclasses import dataclass

@dataclass
class MarsAgent:
    reserve: float
    rate: float
    active_compensation: bool = False

global_agents: list[MarsAgent] = []
def init_agents():
    global_agents.extend([MarsAgent(50, 0.1), MarsAgent(40, 0.05)])

def simulate_time(t: int) -> bool:
    total_rate = sum(a.rate for a in global_agents)
    critical_dist = min(a.reserve - (total_rate * t) for a in global_agents)
    return critical_dist < 10 and not any(a.active_compensation for a in global_agents)

init_agents()
assert len(global_agents) == 2, "Agenten nicht initialisiert"
print(f"T=0: {simulate_time(0)}, T=50: {simulate_time(50)}")
