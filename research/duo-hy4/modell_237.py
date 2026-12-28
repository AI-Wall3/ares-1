import math

class Agent:
    def __init__(self, reserve):
        self.reserve = reserve
        self.active_compensation = False
    
    def tick(self):
        if not self.active_compensation:
            self.reserve -= 1
        return self.reserve > 0

def simulate_ares1():
    agents = [Agent(20), Agent(15)]
    time_steps = 10
    crash_detected = False
    
    for t in range(time_steps):
        for agent in agents:
            if not agent.tick():
                crash_detected = True
                break
        if crash_detected:
            break
    
    # Prüfen: Mindestens ein Agent hat Reserve < 10 und keine aktive Kompensation
    for agent in agents:
        if agent.reserve < 10 and not agent.active_compensation:
            return f"Krisen-Schwellenkennzahl erfüllt bei t={t}: {agent.reserve} <= 10"
    
    return "Kein Krisenzustand erreicht."

simulate_ares1()
assert simulate_ares1().startswith("Krisen")
print(simulate_ares1())