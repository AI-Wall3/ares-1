import random

class MarsAgent:
    def __init__(self, name, reserve):
        self.name = name
        self.reserve = reserve
        self.active_compensation = False

def run_simulation():
    global_agents = [MarsAgent(f"A{i}", 100) for i in range(3)]
    tick = 0
    crashed = False
    while tick < 20 and not crashed:
        for agent in global_agents:
            if agent.reserve <= 10:
                crashed = True
                break
            agent.reserve -= random.uniform(1, 5)
            # Individuelle Kompensation prüfen
            if not any(a.active_compensation for a in global_agents):
                agent.active_compensation = False
        tick += 1
    return crashed

if __name__ == "__main__":
    result = run_simulation()
    assert result, "Simulation sollte bei fehlender Kompensation crashen"
    print(f"Crash eingetreten: {result}")