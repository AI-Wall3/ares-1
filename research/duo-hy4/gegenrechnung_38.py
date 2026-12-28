import math
class Ares1Stability:
    def __init__(self, R, ATR, Threshold):
        self.R = R
        self.ATR = ATR
        self.Threshold = Threshold
        # Korrektur: Puffer ist Differenz zwischen Ressourcen und normalem Verbrauch
        # Normaler Verbrauch pro Zeiteinheit bei ATR=1 ist 1/Threshold
        # Bei ATR > 1 steigt der Verbrauch linear
        self.Puffer = self.R - (self.ATR / self.Threshold)
        # Kollaps tritt ein, wenn Puffer <= 0
        self.collapse = self.Puffer <= 0
    def simulate(self):
        if self.collapse:
            print("KOLLAPS: Thermodynamisches Gleichgewicht nicht erreichbar.")
            return False
        else:
            print(f"STABILITÄT: Puffer={self.Puffer:.2f}")
            return True

# Szenario 1: R=1, ATR=6, Threshold=5 -> Puffer = 1 - (6/5) = -0.2 -> KOLLAPS
assert Ares1Stability(1, 6, 5).collapse == True
print("Test 1 bestanden: Kollaps bei negativem Puffer.")

# Szenario 2: R=2, ATR=3, Threshold=5 -> Puffer = 2 - (3/5) = 1.4 -> STABIL
assert Ares1Stability(2, 3, 5).collapse == False
print("Test 2 bestanden: Stabilität bei positivem Puffer.")

# Szenario 3: R=1, ATR=5, Threshold=5 -> Puffer = 0 -> KOLLAPS (Grenzfall)
assert Ares1Stability(1, 5, 5).collapse == True
print("Test 3 bestanden: Kollaps bei genau null Puffer.")

print("Validierung abgeschlossen: Alle thermodynamischen Grenzen validiert.")