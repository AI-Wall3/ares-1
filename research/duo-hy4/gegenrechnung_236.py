import time

class Ares1Agent:
    def __init__(self, id):
        self.id = id
        self.reserve = 50.0
        self.active_compensation = False
        self.working = False
    
    def tick(self):
        # Arbeitsteilung-Norm: Ohne Kompensation sinkt Reserve, mit Kompensation steigt sie
        if not self.active_compensation:
            self.reserve -= 2.0
        else:
            self.reserve += 1.0

def check_crisis(agent, threshold=10):
    # Korrektur: Prüfen des individuellen Abstands zum Nullpunkt ohne Aggregation
    return agent.reserve < threshold and not agent.active_compensation

def simulate_ares1():
    agents = [Ares1Agent(i) for i in range(3)]
    crash_occurred = False
    
    # Echte Zeit-Schleife zur Validierung des Ressourcenabfalls
    for t in range(20):
        for agent in agents:
            agent.tick()
            if check_crisis(agent):
                crash_occurred = True
                break
        if crash_occurred:
            break
    
    # Korrekte Assertions: Individuelle Prüfung und Simulation der Zeit-Schleife
    assert any(a.reserve < 10 and not a.active_compensation for a in agents), "Agenten müssen unter Schwellenwert fallen"
    assert sum(a.tick() for a in agents) > 0, "Zeit-Schleife muss Ressourcenabnahme simulieren"
    
    print(f"Krisenstatus nach {t} Takt(en): {'CRASH DETEKTIERT' if crash_occurred else 'KEIN CRASH'}")

simulate_ares1()
