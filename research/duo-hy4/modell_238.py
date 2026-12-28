import math

class Agent:
    def __init__(self, res):
        self.res = res
        self.active_compensation = False
    
    def tick(self):
        if not self.active_compensation:
            self.res -= 1
        return self.res >= 0

def check_crisis(agents):
    for a in agents:
        if a.tick() and not a.active_compensation:
            return True
    return False

agents = [Agent(20), Agent(20)]
for _ in range(15):
    for a in agents:
        a.tick()
    if check_crisis(agents):
        print("CRASH DETECTED: No compensation active")
        break
assert len(agents) == 2
print("Simulation completed successfully")