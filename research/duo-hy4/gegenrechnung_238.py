import math

class Agent:
    def __init__(self, res):
        self.res = res
        self.active_compensation = False
        self.last_tick_res = res
    
    def tick(self):
        if not self.active_compensation:
            self.res -= 1
        else:
            self.res += 0.5 # Kompensationssimulation
        self.last_tick_res = self.res
        return self.res >= 0

def check_crisis(agents):
    crisis_count = 0
    for a in agents:
        if not a.tick() and not a.active_compensation:
            crisis_count += 1
    return crisis_count > 0

# Szenario: Zwei Agenten ohne Kompensation, Ressourcenabfall
agents = [Agent(20), Agent(20)]
for _ in range(15):
    for a in agents:
        a.tick()
    if check_crisis(agents):
        print("CRASH DETECTED: No compensation active")
        break
assert len(agents) == 2, "Agentenanzahl muss 2 sein"
print("Simulation completed successfully")