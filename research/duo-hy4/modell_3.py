import math

class Ares1Sandbox:
    def __init__(self):
        self.R = 100.0  # Ressourcen (Wasser, Sauerstoff)
        self.D = 50.0   # Bedarf pro Zeiteinheit
        self.t = 0.0   # Zeit in Tagen
        self.CSI = 0.0
    
    def berechne_CSI(self):
        if self.D == 0:
            return 0.0
        self.CSI = (self.R / self.D) * 100.0 * math.exp(-0.1 * self.t)
        return self.CSI
    
    def validiere_System(self):
        assert 0 < self.R <= 200, "Ressourcen müssen zwischen 0 und 200 liegen"
        assert 0 < self.D <= 100, "Bedarf muss zwischen 0 und 100 liegen"
        print(f"CSI(t={self.t:.1f}) = {self.CSI:.2f}")

if __name__ == "__main__":
    system = Ares1Sandbox()
    system.berechne_CSI()
    system.validiere_System()