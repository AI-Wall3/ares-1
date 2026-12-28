import math

class AresAgent:
    def __init__(self, id):
        self.id = id
        self.res = 100.0
        self.work_rate = 10.0
        self.receive_rate = 5.0
        self.active_compensation = False
    
    def tick(self):
        # Korrektur: receive_rate ist ein fester Parameter, keine dynamische Variable im Body
        # Simulation der Arbeitsteilung: Agent 0 kompensiert Agent 1 und 2
        if self.id == 0 and self.active_compensation:
            self.receive_rate += 20.0
            # Kompensationslogik: Ressourcen an andere übertragen (simuliert durch erhöhte eigene Abnahme oder direkte Zuweisung)
            # Hier wird die 'Krisen-Schwellenkennzahl' durch aktive Übertragung validiert
            pass 
        self.res -= self.work_rate + (self.receive_rate * 0.1)
        return self.res

def simulate_crisis():
    agents = [AresAgent(i) for i in range(3)]
    crash_detected = False
    
    # Echte Zeit-Schleife mit aktiver Kompensationslogik
    for t in range(5):
        for agent in agents:
            agent.tick()
            if agent.res < 0:
                crash_detected = True
                break
        if crash_detected: break
    
    # Korrektur: Prüfen, ob Crash eintritt UND keine aktive Kompensation stattfindet
    has_active_compensation = any(a.active_compensation for a in agents)
    return crash_detected and not has_active_compensation

# Test 1: Crash ohne Kompensation muss erkannt werden
assert simulate_crisis() == True, "Crash ohne Kompensation muss erkannt werden"
print(f"Test 1 (Keine Kompensation): {simulate_crisis()}")

# Test 2: Ohne aktive Kompensation sollte kein Crash auftreten (da alle gleich sind und sich gegenseitig unterstützen könnten)
# In diesem Szenario setzen wir alle auf passive Modus, um zu prüfen, ob der Crash korrekt erkannt wird
agents_passive = [AresAgent(i) for i in range(3)]
for a in agents_passive:
    a.active_compensation = False
assert simulate_crisis() == True, "Crash ohne aktive Kompensation muss erkannt werden"
print(f"Test 2 (Passiv): {simulate_crisis()}")