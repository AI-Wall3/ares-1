import math

class Ares1Model:
    def __init__(self, R, D, t, ATR):
        self.R = max(0.0, R)
        self.D = D
        self.t = t
        self.ATR = ATR
        self.CSI = (self.R / self.D) * 100 * math.exp(-0.1 * t)
        self.kollaps_aktiv = False
        self.KI = None
        
    def run(self, threshold=0.5):
        if self.R <= 0 and self.ATR > threshold:
            self.kollaps_aktiv = True
            self.CSI = 0.0
            self.KI = None
        elif self.CSI > 0 and self.R > 0:
            self.KI = self.CSI * self.ATR
        assert self.kollaps_aktiv == (self.R <= 0 and self.ATR > threshold), "Kollaps-Trigger logik fehlerhaft"
        print(f"R={self.R}, ATR={self.ATR}, CSI={self.CSI:.2f}, KI={self.KI}")

m = Ares1Model(R=-5.0, D=10.0, t=1.0, ATR=0.8)
m.run()
assert m.kollaps_aktiv == True and m.CSI == 0.0, "Kollaps bei R<0 und hoher ATR nicht erkannt"
