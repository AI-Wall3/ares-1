import math

class Ares1Sim:
    def __init__(self, R=5, ATR=6, CSI=2.0, Threshold=2.0):
        self.R = R
        self.ATR = ATR
        self.CSI = CSI
        self.Threshold = Threshold
        self.Collapse = False
        self.KI = None
    
    def run(self):
        # Kollaps-Logik: R<=0 ODER ATR>=Threshold
        if self.R <= 0 or self.ATR >= self.Threshold:
            self.Collapse = True
        else:
            # KI Berechnung nur wenn CSI>0 und kein Kollaps
            self.KI = self.CSI * self.ATR
        return self
    
    def check(self):
        # Prüfung der thermodynamischen Realität: Kollaps bei ATR=6, Threshold=2
        expected_collapse = (self.R <= 0) or (self.ATR >= self.Threshold)
        expected_ki = None if expected_collapse else self.CSI * self.ATR
        
        # Asserts zur Validierung der Logik
        assert self.Collapse == expected_collapse, f"Kollaps-Status falsch: erwartet {expected_collapse}, erhalten {self.Collapse}"
        assert self.KI == expected_ki, f"KI-Wert falsch: erwartet {expected_ki}, erhalten {self.KI}"
        
        # Ausgabe des Ergebnisses
        print(f"Ares1 Simulation: R={self.R}, ATR={self.ATR}, CSI={self.CSI}")
        print(f"Kollaps-Trigger: {'AKTIV' if self.Collapse else 'INAKTIV'} (Bedingung: {self.R <= 0 or self.ATR >= self.Threshold})")
        print(f"KI-Ergebnis: {self.KI}")
        return True

if __name__ == "__main__":
    sim = Ares1Sim()
    sim.run()
    sim.check()