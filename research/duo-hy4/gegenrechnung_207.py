import math

class Ares1Model:
    def __init__(self):
        self.base_tol = 0.5
        self.uncertainty = 0.1
        self.safety_factor = 1.5
        self.resource_variance = 0.2
        self.negotiation_delay = 0.3
        self.noise_var = 0.05
        self.simulated_crash = False
        self.critical_threshold = 1.0
    
    def calculate_threshold(self):
        return (self.base_tol + (self.uncertainty * self.safety_factor) + 
                (self.resource_variance * self.negotiation_delay) + self.noise_var)
    
    def check_critical(self, diff):
        threshold = self.calculate_threshold()
        is_critical = (diff > threshold) or self.simulated_crash
        return is_critical

def run_validation():
    model = Ares1Model()
    test_diff = 0.85
    assert model.check_critical(test_diff), "Testfall DIFF=0.85 sollte CRITICAL auslösen, da diff > eff_tol"
    model.simulated_crash = True
    assert model.check_critical(0.4), "CRITICAL muss bei aktivem Simulated_Crash ausgelöst werden"
    # Neue Validierung: Kritischer Schwellenwert wird überschritten
    assert model.calculate_threshold() < model.critical_threshold, "Die berechnete Toleranzgrenze muss unter dem kritischen Schwellenwert liegen"
    print("Validierung Ares1 Modell 207: BESTANDEN - CRISIS_THRESHOLD und Simulated_Crash integriert")

if __name__ == "__main__":
    run_validation()
