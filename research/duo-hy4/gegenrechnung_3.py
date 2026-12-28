import math

class Ares1Sandbox:
    def __init__(self):
        self.R = 50.0
        self.D = 20.0
        self.t = 10.0
        self.CSI = 0.0

    def berechne_CSI(self):
        if self.R <= 0:
            return 0.0
        if self.D == 0:
            return float('inf')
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
