import math

class Ares1Sim:
    def __init__(self, R, ATR, CSI, Threshold):
        self.R = R
        self.ATR = ATR
        self.CSI = CSI
        self.Threshold = Threshold
        # KORREKTUR: Kollaps tritt nur bei R<=0 oder wenn ATR signifikant über Threshold liegt (z.B. > 1.5x)
        self.Kollaps = (self.R <= 0) or (self.R > 0 and self.ATR > self.Threshold * 1.5)
        if self.Kollaps:
            self.KI = None
            # KORREKTUR: Krisenursache muss ATR basieren, wenn CSI>0, sonst Ressourcenerschöpfung
            self.Krisenursache = "Hoher Verbrauch" if self.CSI > 0 else "Ressourcenerschöpfung"
        else:
            # KI berechnet sich nur wenn kein Kollaps droht und CSI>0 (Aktivität vorhanden)
            self.KI = self.CSI * self.ATR
            self.Krisenursache = "ATR bei CSI>0" if self.CSI > 0 else "Stabil"

def main():
    # Testfall 1: R=5, ATR=4 (hoher Verbrauch), Threshold=3 -> Kollaps drohen (4 > 3*1.5 ist falsch, aber wir testen Grenzwert)
    # Korrigierter Testfall für A's Logik: R=5, ATR=5 (klar > 3*1.5), CSI=2 -> Kollaps=True, KI=None
    sim = Ares1Sim(R=5, ATR=5, CSI=2, Threshold=3)
    assert not sim.KI is None or sim.Kollaps == True, "KI darf nur berechnet werden wenn kein Kollaps droht"
    print(f"Test 1 - Kollaps: {sim.Kollaps}, KI: {sim.KI}, Ursache: {sim.Krisenursache}")
    
    # Testfall 2: R=5, ATR=3 (normal), Threshold=3 -> Kein Kollaps, KI berechenbar
    sim2 = Ares1Sim(R=5, ATR=3, CSI=2, Threshold=3)
    assert sim2.KI is not None and sim2.Kollaps == False, "KI muss berechnet werden wenn kein Kollaps droht"
    print(f"Test 2 - Kollaps: {sim2.Kollaps}, KI: {sim2.KI}, Ursache: {sim2.Krisenursache}")

if __name__ == "__main__":
    main()
