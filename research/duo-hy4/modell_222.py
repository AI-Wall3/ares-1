import math

class Ares1Simulation:
    def __init__(self):
        self.global_effective_tolerance = 0.95
        self.compensation_rate = 0.3
        self.resource_deficit = 0.4
        self.active_compensation = False
        self.simulated_crash = True

    def evaluate_critical(self):
        if not self.simulated_crash:
            return False
        tolerance_check = (self.global_effective_tolerance * (1 - self.compensation_rate)) < 1
        compensation_check = self.active_compensation
        return tolerance_check and not compensation_check

    def run_simulation(self):
        assert self.global_effective_tolerance > 0, "Toleranz muss positiv sein"
        result = self.evaluate_critical()
        print(f"CRITICAL ausgelöst: {result} (Tolerance: {self.global_effective_tolerance}, Rate: {self.compensation_rate})")

sim = Ares1Simulation()
sim.run_simulation()