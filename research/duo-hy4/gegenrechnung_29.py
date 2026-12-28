import math

class Ares1Sandbox:
    def __init__(self, resources: float, ahr: float, threshold: float = 5):
        self.R = resources
        self.ATR = ahr
        self.THRESHOLD = threshold
        # Korrektur: R=0 ist Kollaps, R>0 ist Existenzbasis. ATR>=Threshold löst auch Kollaps aus.
        self.CRISIS = (self.R <= 0) or (self.ATR >= self.THRESHOLD)
    
    def run_simulation(self):
        # Existenzvoraussetzung: Ressourcen müssen strikt positiv sein
        assert self.R > 0, "Ressourcen müssen strikt positiv sein für Existenz"
        if self.CRISIS:
            print(f"KOLLAPS: R={self.R}, ATR={self.ATR}")
        else:
            print(f"STABIL: R={self.R}, ATR={self.ATR}")

# Testfall 1: R=0 (existenzieller Kollaps), ATR=4 (innerhalb Threshold)
s1 = Ares1Sandbox(resources=0, ahr=4)
s1.run_simulation()

# Testfall 2: R=1 (Existenzbasis), ATR=6 (überschreitet Threshold -> Kollaps durch Überlastung)
s2 = Ares1Sandbox(resources=1, ahr=6)
s2.run_simulation()
