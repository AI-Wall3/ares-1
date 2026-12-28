import math
class Ares1Stability:
    def __init__(self, R, ATR, Threshold):
        self.R = R
        self.ATR = ATR
        self.Threshold = Threshold
        self.Puffer = self.R - (self.ATR / self.Threshold)
        self.collapse = self.Puffer <= 0
    def simulate(self):
        if self.collapse:
            print("KOLLAPS: Thermodynamisches Gleichgewicht nicht erreichbar.")
            return False
        else:
            print(f"STABILITÄT: Puffer={self.Puffer:.2f}")
            return True
assert Ares1Stability(1, 6, 5).collapse == True
print("Validierung abgeschlossen: Kollaps bei R=1, ATR=6 ist irreversibel.")