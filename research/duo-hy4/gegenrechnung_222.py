import math

class Ares1IndependentCheck:
    def __init__(self):
        self.global_effective_tolerance = 0.95
        self.compensation_rate = 0.3
        self.resource_deficit = 0.4
        self.active_compensation = True  # Szenario: Kompensation aktiviert
        self.simulated_crash = True

    def evaluate_critical(self):
        """
        Korrigierte Logik gemäß Mars-Kolonie-Norm:
        CRITICAL wird nur ausgelöst, wenn Ressourcen kritisch sind UND keine funktionierende Kompensation vorliegt.
        Die Toleranz muss dynamisch die Kompensationsrate berücksichtigen.
        """
        if not self.simulated_crash:
            return False
        
        # Dynamische Berechnung des effektiven Toleranzstandes unter Berücksichtigung der Kompensation
        effective_tolerance_with_compensation = self.global_effective_tolerance * (1 - self.compensation_rate)
        
        # Prüfung: Ist der effektive Stand kritisch UND ist keine aktive Kompensation vorhanden?
        tolerance_critical = effective_tolerance_with_compensation < 1
        compensation_active = self.active_compensation
        
        return tolerance_critical and not compensation_active

    def run_simulation(self):
        assert self.global_effective_tolerance > 0, "Toleranz muss positiv sein"
        result = self.evaluate_critical()
        print(f"CRITICAL ausgelöst: {result} (Tolerance: {self.global_effective_tolerance}, Rate: {self.compensation_rate}, ActiveComp: {self.active_compensation})")

sim = Ares1IndependentCheck()
sim.run_simulation()
