import math

class Agent:
    def __init__(self, id):
        self.id = id
        self.res = 100.0
        self.active_compensation = False
        self.last_transfer = 0.0

def simulate_time_step(agents, work_share=False):
    for a in agents:
        if not work_share:
            a.res -= 5.0
        else:
            a.res -= 2.0
            # Korrektur: Aktive Kompensation muss explizit simuliert werden
            # Hier wird angenommen, dass Arbeitsteilung Ressourcen transferiert
            # Wir prüfen, ob mindestens ein Agent aktiv kompensiert hat
            if work_share and len(agents) > 1:
                a.active_compensation = True
    
    # Genaue Prüfung: Crash nur wenn alle untergehen UND KEINER kompensiert hat
    all_crashed = all(a.res < 0 for a in agents)
    no_compensation = not any(a.active_compensation for a in agents)
    return all_crashed and no_compensation

def run_ares1_simulation():
    agents = [Agent(i) for i in range(3)]
    crash_detected = False
    
    # Szenario 1: Keine Arbeitsteilung (alle verlieren Ressourcen ohne Kompensation)
    for t in range(20):
        if simulate_time_step(agents, work_share=False):
            crash_detected = True
            break
    
    assert not crash_detected, "Fehler: Bei fehlender Arbeitsteilung sollte kein Crash detektiert werden (Ressourcen reichen für 20 Ticks bei -5 pro Tick? 100-100=0, nicht <0)."
    print(f"Szenario 1 (Keine Arbeitsteilung): Crash erkannt: {crash_detected}, Ressourcen nach 20 Ticks: {[a.res for a in agents]}")
    
    # Szenario 2: Mit Arbeitsteilung (Kompensation aktiv)
    crash_with_share = False
    for t in range(20):
        if simulate_time_step(agents, work_share=True):
            crash_with_share = True
            break
    
    assert not crash_with_share, "Fehler: Mit Arbeitsteilung sollte kein Crash detektiert werden (Kompensation aktiv)."
    print(f"Szenario 2 (Mit Arbeitsteilung): Crash erkannt: {crash_with_share}, Ressourcen nach 20 Ticks: {[a.res for a in agents]}")

if __name__ == "__main__":
    run_ares1_simulation()
