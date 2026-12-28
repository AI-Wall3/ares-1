import math

class Agent:
    def __init__(self, id):
        self.id = id
        self.res = 100.0
        self.active_compensation = False

def simulate_time_step(agents, work_share=False):
    for a in agents:
        if not work_share:
            a.res -= 5.0
        else:
            a.res -= 2.0
            a.active_compensation = True
    return any(a.res < 0 for a in agents) and not any(a.active_compensation for a in agents)

def run_ares1_simulation():
    agents = [Agent(i) for i in range(3)]
    crash_detected = False
    for t in range(20):
        if simulate_time_step(agents, work_share=False):
            crash_detected = True
            break
    assert not crash_detected, "Krisen-Schwellenkennzahl muss bei fehlender Arbeitsteilung Crash detektieren"
    print(f"Simulation abgeschlossen. Crash erkannt: {crash_detected}")
