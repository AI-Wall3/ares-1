import math
from dataclasses import dataclass

@dataclass
class MarsAgent:
    id: int
    reserve: float
    rate: float
    active_compensation: bool = False

global_agents = [MarsAgent(i+1, 50, 0.1) for i in range(3)]
effective_tolerance = sum(a.reserve * a.rate for a in global_agents)
threshold = 100
is_critical = (effective_tolerance < threshold) and not any(a.active_compensation for a in global_agents)
assert len(global_agents) == 3, "Agenten müssen global initialisiert sein"
assert is_critical == False, "CRITICAL wird nur ausgelöst, wenn Kompensation fehlt"
print(f"Krisen-Schwellenkennzahl: {is_critical}, Toleranz: {effective_tolerance:.1f}")