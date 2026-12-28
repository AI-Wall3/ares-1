import math

class Ares1CrisisModel:
    def __init__(self):
        self.global_effective_tolerance = 0.30
        self.simulated_crash = True
        self.active_compensation = False
        self.res_diff = 0.45

    def calculate_crisis_level(self):
        if self.simulated_crash and self.res_diff > self.global_effective_tolerance and not self.active_compensation:
            return "CRITICAL"
        elif self.simulated_crash and self.res_diff <= self.global_effective_tolerance or self.active_compensation:
            return "WARNING"
        else:
            return "NORMAL"

    def run_validation(self):
        model = Ares1CrisisModel()
        result = model.calculate_crisis_level()
        assert result == "CRITICAL", f"Krise sollte ausgelöst werden, da res_diff ({model.res_diff}) > tolerance ({model.global_effective_tolerance}) und keine Kompensation."}
        print(f"Ares1-Krisenstatus: {result}")

model = Ares1CrisisModel()
model.run_validation()
