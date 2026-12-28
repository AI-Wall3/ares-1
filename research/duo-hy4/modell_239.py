import math

class AresAgent:
    def __init__(self, id):
        self.id = id
        self.res = 100.0
        self.active_compensation = False
    
    def tick(self, work_rate=10.0, receive_rate=5.0):
        if self.active_compensation:
            self.receive_rate += 20.0
        self.res -= work_rate + self.receive_rate * 0.1
        return self.res

def simulate_crisis():
    agents = [AresAgent(i) for i in range(3)]
    crash_detected = False
    
    for _ in range(5):
        for agent in agents:
            agent.tick()
            if agent.res < 0:
                crash_detected = True
                break
        if crash_detected: break
    
    return any(a.res < 0 for a in agents) and not any(a.active_compensation for a in agents)

assert simulate_crisis() == True, "Crash ohne Kompensation muss erkannt werden"
print(f"Krisen-Schwellenkennzahl: {simulate_crisis()}")