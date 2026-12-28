import math

class Ares1Sandbox:
    def __init__(self, resources: float, ahr: float, threshold: float = 5):
        self.R = resources
        self.ATR = ahr
        self.THRESHOLD = threshold
        self.CRISIS = (self.R <= 0) or (self.ATR >= self.THRESHOLD)
    
    def run_simulation(self):
        assert self.R > 0, "Ressourcen müssen positiv sein für Existenz"
        if self.CRISIS:
            print(f"KOLLAPS: R={self.R}, ATR={self.ATR}")
        else:
            print(f"STABIL: R={self.R}, ATR={self.ATR}")

# Testfall: R=1 (stabil), ATR=6 (instabil durch Threshold) if __name__ == "__main__":
s = Ares1Sandbox(resources=1, ahr=6)
s.run_simulation()
