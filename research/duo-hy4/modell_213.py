import math

class Ares1CrisisModel:
    def __init__(self):
        self.base_tolerance = 0.30
        self.simulated_crash = False
        self.collective_decision_made = False
        self.diff = 0.45
        self.dynamic_compensation_factor = 0.5

    def calculate_crisis_level(self):
        if not self.simulated_crash:
            return 'NORMAL'
        effective_tolerance = self.base_tolerance * (1 - self.dynamic_compensation_factor)
        if self.diff > effective_tolerance:
            return 'CRITICAL'
        return 'WARNING'

    def run_validation(self):
        assert self.simulated_crash, "Simulated_Crash muss aktiv sein für CRITICAL-Status"
        result = self.calculate_crisis_level()
        print(f"Crisis Level: {result}, Diff: {self.diff}, Effective Tolerance: {effective_tolerance}")
        return result

model = Ares1CrisisModel()
model.simulated_crash = True
model.collective_decision_made = False
model.dynamic_compensation_factor = 0.5
model.run_validation()