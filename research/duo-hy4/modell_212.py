import math

class Ares1Model:
    def __init__(self):
        self.base_tolerance = 0.30
        self.critical_threshold = 0.70
        self.simulated_crash = False
        self.collective_decision_made = False
        self.diff = 0.45
        self.effective_tolerance = self.base_tolerance * 0.7 if not self.simulated_crash else self.base_tolerance * 0.3
    
    def calculate_critical(self):
        condition1 = self.diff > self.effective_tolerance
        event_trigger = self.simulated_crash or (not self.collective_decision_made and self.diff > self.base_tolerance)
        return condition1 and event_trigger

def run_simulation():
    model = Ares1Model()
    result = model.calculate_critical()
    assert result == True, "CRITICAL muss bei Crash und hoher Differenz ausgelöst werden"
    print(f"Krisen-Schwellenkennzahl: {result}")

run_simulation()