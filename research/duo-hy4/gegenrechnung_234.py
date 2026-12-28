import math
from dataclasses import dataclass

@dataclass
class MarsAgent:
    reserve: float
    active_compensation: bool
    tick: int = 0

def simulate_crisis(agents, time_steps=5):
    for t in range(time_steps):
        # Dynamische Kompensationsrate basierend auf globaler Notlage
        if any(a.reserve < 10 for a in agents):
            compensation_rate = sum(a.reserve for a in agents) / len(agents)
            for a in agents:
                if not a.active_compensation and a.reserve > 5:
                    a.reserve += compensation_rate * 0.1
        # Individueller Abfall
        for a in agents:
            a.reserve -= 2
    return any(a.reserve < 10 for a in agents) and not any(a.active_compensation for a in agents)

# Testdaten: Agent mit zu wenig Reserve ohne Kompensation
agents = [MarsAgent(reserve=8, active_compensation=False)]
result = simulate_crisis(agents)
assert result == True, "Krise sollte bei fehlender Kompensation und niedrigem Reserve eingetreten sein"
print(f"Krisen-Schwellenkennzahl (Tick {len(agents)}): {'CRITICAL' if result else 'SAFE'}")