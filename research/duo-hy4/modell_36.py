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
            print(f"KOLLAPS: Puffer={self.Puffer:.2f} (Irreversibel)")
            return False
        else:
            print(f"STABIL: Puffer={self.Puffer:.2f}")
            return True

# Testfälle
assert Ares1Stability(1.0, 8.5, 5.0).collapse == True, "R=1, ATR=8.5 muss kollabieren"
assert Ares1Stability(1.0, 4.0, 5.0).simulate() == True, "R=1, ATR=4.0 muss stabil bleiben"

result = Ares1Stability(1.0, 6.0, 5.0)
print(f"Ergebnis R=1, ATR=6: {'KOLLAPS' if result.collapse else 'STABIL'}")