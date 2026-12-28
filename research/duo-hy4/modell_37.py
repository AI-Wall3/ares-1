import math
class Ares1Stability:
    def __init__(self, R, ATR, Threshold):
        self.R = R
        self.ATR = ATR
        self.Threshold = Threshold
        self.Puffer = self.R - (self.ATR / self.Threshold)
        self.collapse = self.Puffer <= 0
    
    def simulate(self):
        assert self.R == 1 and self.ATR == 6, "Parameter müssen R=1 und ATR=6 sein"
        result = {"Puffer": round(self.Puffer, 2), "Kollaps": self.collapse}
        print(f"Ergebnis: Puffer={result['Puffer']}, Kollaps={result['Kollaps']}", file=__import__('sys').stderr)
        return result

if __name__ == "__main__":
    system = Ares1Stability(1, 6, 5)
    system.simulate()