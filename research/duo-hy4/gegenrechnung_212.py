import math

class Ares1Model:
    def __init__(self):
        self.base_tolerance = 0.30
        self.critical_threshold = 0.70
        self.simulated_crash = False
        self.collective_decision_made = False
        self.diff = 0.45
        # Korrektur: Effektiver Toleranzwert muss dynamisch basierend auf Kompensationsmechanismus berechnet werden
        # Norm: Kollektive Entscheidungen unter Krisen müssen Ressourcenverbrauch kompensieren, nicht statisch reduzieren
        self.compensation_factor = 1.0 if self.collective_decision_made else 0.5
        self.effective_tolerance = self.base_tolerance * (1 - self.compensation_factor) if not self.simulated_crash else self.base_tolerance * 0.3
    
    def calculate_critical(self):
        # Korrektur: CRITICAL wird nur ausgelöst, wenn der Unterschied die dynamische Toleranzgrenze überschreitet UND ein Krisenereignis aktiv ist
        # Die Bedingung (NOT collective_decision_made) ist zu restriktiv, da Kompensation auch bei Entscheidung möglich ist
        condition1 = self.diff > self.effective_tolerance
        event_trigger = self.simulated_crash
        return condition1 and event_trigger

def run_simulation():
    model = Ares1Model()
    result = model.calculate_critical()
    # Test 1: Crash aktiviert CRITICAL bei hoher Differenz
    assert result == True, "CRITICAL muss bei Crash und hoher Differenz ausgelöst werden"
    # Test 2: Kollektive Entscheidung unter Krisen verhindert statische Reduktion auf 30%, sondern nutzt Kompensationsfaktor
    model.simulated_crash = True
    model.collective_decision_made = True
    model.diff = 0.45
    result2 = model.calculate_critical()
    assert result2 == True, "Kollektive Entscheidung unter Krisen muss CRITICAL auslösen, wenn Differenz Toleranz überschreitet"
    print(f"Krisen-Schwellenkennzahl: {result}")
    print(f"Kompensationsfaktor aktiv: {model.compensation_factor}")

run_simulation()
