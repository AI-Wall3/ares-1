import math

class Ares1Model:
    def __init__(self):
        self.base_tolerance = 0.3
        self.simulated_crash = False
        self.collective_decision_made = False
        self.diff = 0.45
    
    def calculate_critical(self):
        if self.simulated_crash:
            effective_tolerance = self.base_tolerance * (1 - 0.3)
        else:
            effective_tolerance = self.base_tolerance
        
        is_critical_by_diff = self.diff > effective_tolerance
        is_critical_by_event = self.simulated_crash or (not self.collective_decision_made and self.diff > self.base_tolerance)
        
        return is_critical_by_diff and is_critical_by_event
    
    def run_simulation(self):
        self.simulated_crash = True
        self.diff = 0.45
        result = self.calculate_critical()
        assert result == True, "CRITICAL muss bei Crash und hoher Differenz ausgelöst werden"
        print(f"Krisenstatus: {'CRITICAL' if result else 'NORMAL'} | Toleranz angepasst: {self.base_tolerance * 0.7:.2f}")

model = Ares1Model()
model.run_simulation()