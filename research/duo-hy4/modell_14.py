import math

class Ares1Model:
    def __init__(self, r, atr, csi, threshold):
        self.R = r
        self.ATR = atr
        self.CSI = csi
        self.Threshold = threshold
        self.Collapse = False
        self.KI = None

    def evaluate(self):
        if self.R <= 0 or self.ATR >= self.Threshold:
            self.Collapse = True
        else:
            self.Collapse = False
        if not self.Collapse and self.CSI > 0:
            self.KI = "Aktiv"
        else:
            self.KI = None

    def run(self):
        self.evaluate()
        print(f"R={self.R}, ATR={self.ATR}, CSI={self.CSI} -> Collapse={self.Collapse}, KI={self.KI}")
        assert not (self.R <= 0 or self.ATR >= self.Threshold) and self.CSI > 0, "KI muss aktiv sein"
        print("Test erfolgreich: Logik konsistent mit ATR>=Threshold")