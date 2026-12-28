import math

class Ares1Workload:
    def __init__(self):
        self.CRITICAL_LIMIT = 1.0
        self.TOLERANCE = 1e-9
    
    def get_status(self, workload):
        if workload == self.CRITICAL_LIMIT:
            return 'COLLAPSE'
        elif abs(workload - self.CRITICAL_LIMIT) >= self.TOLERANCE:
            return 'OPERATIONAL'
        else:
            return 'STABLE'

agent = Ares1Workload()
assert agent.get_status(1.0 + 1e-10) == 'STABLE', "Abweichung unter Toleranz muss stabil sein"
assert agent.get_status(1.0 + 2e-9) == 'OPERATIONAL', "Abweichung über Toleranz ist operativ"
print(f"Status bei 1.0: {agent.get_status(1.0)}")
print(f"Status bei 1.0+1e-10: {agent.get_status(1.0 + 1e-10)}")
