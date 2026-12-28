import math
from dataclasses import dataclass

@dataclass
class Agent:
    reserve: float
    rate: float
    active_compensation: bool

def init_agents(count: int) -> list[Agent]:
    return [Agent(reserve=10.0, rate=2.5, active_compensation=True) for _ in range(count)]

def calc_tolerance(agents: list[Agent]) -> float:
    return sum(a.reserve + (a.rate * a.active_compensation) for a in agents)

THRESHOLD = 15.0
CRITICAL = False
active_agents = init_agents(3)
tolerance = calc_tolerance(active_agents)
# Korrektur: Dynamische Validierung der kollektiven Kompensation vor CRITICAL-Status
CRITICAL = tolerance < THRESHOLD and not any(a.active_compensation for a in active_agents)
assert len(active_agents) == 3, "Agenten-Initialisierung fehlgeschlagen"
assert CRITICAL == False, "Krisen-Schwellenkennzahl ignoriert aktive Kompensation"
print(f"Tolerance: {tolerance:.1f}, Critical: {CRITICAL}")