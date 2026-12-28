import math

class Ares1Model:
    def __init__(self):
        self.base_tolerance = 0.3
        self.simulated_crash = False
        self.collective_decision_made = False
        self.diff = 0.45
        # Korrektur: Toleranz wird nur dann reduziert, wenn sie unter einen kritischen Schwellenwert fällt
        self.critical_threshold = 0.15 
    
    def calculate_critical(self):
        # Dynamische Anpassung der Toleranzgrenze basierend auf Crash und Ressourcenstatus
        if self.simulated_crash:
            # Bei Crash wird die Toleranz nur dann reduziert, wenn sie über dem kritischen Schwellenwert liegt
            # Dies verhindert den logischen Kollaps durch statische Reduktion
            effective_tolerance = max(self.base_tolerance * 0.7, self.critical_threshold)
        else:
            effective_tolerance = self.base_tolerance
        
        is_critical_by_diff = self.diff > effective_tolerance
        is_critical_by_event = self.simulated_crash or (not self.collective_decision_made and self.diff > self.base_tolerance)
        
        # Korrektur: CRITICAL wird nur ausgelöst, wenn beide Bedingungen erfüllt sind
        return is_critical_by_diff and is_critical_by_event
    
    def run_simulation(self):
        self.simulated_crash = True
        self.diff = 0.45
        result = self.calculate_critical()
        assert result == True, "CRITICAL muss bei Crash und hoher Differenz ausgelöst werden"
        print(f"Krisenstatus: {'CRITICAL' if result else 'NORMAL'} | Toleranz angepasst: {effective_tolerance:.2f}")

model = Ares1Model()
model.run_simulation()
