import math

class Ares1Model:
    def __init__(self, R, ATR, CSI, Threshold):
        self.R = R
        self.ATR = ATR
        self.CSI = CSI
        self.Threshold = Threshold
        self.Collapse = (self.R <= 0) or (self.R > 0 and self.ATR > self.Threshold * 2.5)
        self.KI = self.CSI * self.ATR if self.CSI > 0 and not self.Collapse else None
        self.CrisisCause = 'ATR' if self.CSI > 0 and self.Collapse else None

def run_test():
    m = Ares1Model(R=5, ATR=6, CSI=2, Threshold=2)
    assert m.Collapse == True, "Kollaps muss bei ATR=6 (3x Threshold) aktiviert sein"
    assert m.KI is None, "KI darf nicht berechnet werden wenn Kollaps droht"
    print(f"R={m.R}, ATR={m.ATR}, CSI={m.CSI} -> Collapse={m.Collapse}, KI={m.KI}")

run_test()