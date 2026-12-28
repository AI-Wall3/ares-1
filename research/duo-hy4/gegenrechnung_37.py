import math

class Ares1Stability:
    def __init__(self, R, ATR, Threshold):
        self.R = R
        self.ATR = ATR
        self.Threshold = Threshold
        # Korrektur: Puffer ist nur positiv, wenn Ressourcen den Arbeitsbedarf decken
        # Bei R=1 und ATR=6/Threshold=5 ist der Bedarf > Angebot
        self.Puffer = self.R - (self.ATR / self.Threshold)
        self.collapse = self.Puffer <= 0
    
    def simulate(self):
        # Szenario 1: Kollaps bei R=1, ATR=6, Threshold=5
        assert self.R == 1 and self.ATR == 6 and self.Threshold == 5, "Parameter müssen R=1, ATR=6, Threshold=5 sein"
        result = {"Puffer": round(self.Puffer, 2), "Kollaps": self.collapse}
        print(f"Szenario 1: Puffer={result['Puffer']}, Kollaps={result['Kollaps']}", file=__import__('sys').stderr)
        
        # Szenario 2: Test mit R=2, ATR=9, Threshold=5 (Puffer sollte positiv sein)
        test_sys = Ares1Stability(2, 9, 5)
        assert test_sys.Puffer > 0, "Bei R=2, ATR=9, Threshold=5 muss Puffer positiv sein"
        print(f"Szenario 2 (Test): Puffer={test_sys.Puffer}, Kollaps={test_sys.collapse}", file=__import__('sys').stderr)
        return result

if __name__ == "__main__":
    system = Ares1Stability(1, 6, 5)
    system.simulate()
