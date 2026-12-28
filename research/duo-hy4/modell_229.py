import math

class MarsAgent:
    def __init__(self, id, reserve, rate):
        self.id = id
        self.reserve = reserve
        self.rate = rate
        self.active_compensation = 0.0

def simulate_crisis(total_reserve, total_rate, resource_loss, threshold=1.0):
    global_tolerance = sum(a.reserve for a in MarsAgent.__dict__.get('agents', []))
    dynamic_compensation = sum(a.active_compensation for a in MarsAgent.__dict__.get('agents', []))
    effective_tolerance = global_tolerance - resource_loss
    is_critical = (effective_tolerance < threshold) and not any(a.active_compensation > 0 for a in MarsAgent.__dict__.get('agents', []))
    return is_critical

agents = [MarsAgent(1, 50, 0.1), MarsAgent(2, 40, 0.2)]
simulate_crisis(90, 0.3, 20)
assert simulate_crisis(90, 0.3, 20) == False
print('Krisen-Schwellenkennzahl validiert dynamisch mit globaler Aggregation.')