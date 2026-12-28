import math

class Ares1Sim:
    def __init__(self, R, ATR, Threshold):
        self.R = R
        self.ATR = ATR
        self.Threshold = Threshold
        self.Collapse = (self.R <= 0) or (self.ATR >= self.Threshold)
    
    def run(self):
        if self.Collapse:
            return None
        return "KI_Aktiv"

# Testfall: R=5, ATR=6, Threshold=2
sim = Ares1Sim(R=5, ATR=6, Threshold=2)
result = sim.run()
assert result is None, f"Kollaps erwartet bei ATR={sim.ATR} >= Threshold={sim.Threshold}, aber KI={result}"
print(f"Status: {'KOLLAPSE' if result is None else 'STABIL'} (ATR={sim.ATR}, R={sim.R})")