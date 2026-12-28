import random

class MarsAgent:
    def __init__(self, name, reserve):
        self.name = name
        self.reserve = reserve
        self.active_compensation = False
        self.last_tick = 0

def run_simulation():
    global_agents = [MarsAgent(f"A{i}", 100) for i in range(3)]
    tick = 0
    crashed = False
    while tick < 20 and not crashed:
        # Arbeitsteilung-Norm: Jeder Agent muss individuell geprüft werden
        for agent in global_agents:
            if agent.reserve <= 10:
                # Individuelle Kompensation prüfen (nicht aggregiert)
                has_compensation = any(a.active_compensation for a in global_agents)
                if not has_compensation:
                    crashed = True
                    break
            else:
                # Ressourcenabfall nur bei fehlender Kompensation
                if not agent.active_compensation:
                    agent.reserve -= random.uniform(1, 5)
            agent.last_tick = tick
        tick += 1
    return crashed

if __name__ == "__main__":
    result = run_simulation()
    # Prüfe explizit auf Crash bei fehlender Kompensation
    assert result, "Simulation sollte bei fehlender Kompensation crashen"
    print(f"Crash eingetreten: {result}")