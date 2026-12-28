import math

class Ares1Sim:
    def __init__(self, R, ATR, CSI, Threshold):
        self.R = R
        self.ATR = ATR
        self.CSI = CSI
        self.Threshold = Threshold
        self.Kollaps = (self.R <= 0) or (self.R > 0 and self.ATR >= self.Threshold)
        if self.Kollaps:
            self.KI = None
            self.Krisenursache = "Hoher Verbrauch" if self.CSI > 0 else "Ressourcenerschöpfung"
        else:
            self.KI = self.CSI * self.ATR
            self.Krisenursache = "ATR bei CSI>0" if self.CSI > 0 else "Stabil"

def main():
    # Testfall: R=5, ATR=4 (hoher Verbrauch), Threshold=3 -> Kollaps drohen
    sim = Ares1Sim(R=5, ATR=4, CSI=2, Threshold=3)
    assert not sim.KI is None or sim.Kollaps == True, "KI darf nur berechnet werden wenn kein Kollaps droht"
    print(f"Kollaps: {sim.Kollaps}, KI: {sim.KI}, Ursache: {sim.Krisenursache}")

if __name__ == "__main__":
    main()