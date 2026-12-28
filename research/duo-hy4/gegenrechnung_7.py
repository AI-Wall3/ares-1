import math

class Ares1Model:
    def __init__(self, R, D, t, ATR):
        self.R = R
        self.D = D
        self.t = t
        self.ATR = ATR
        self.CSI = (self.R / self.D) * 100 * math.exp(-0.1 * t)
        self.kollaps_aktiv = False
        self.KI = None
        
    def run(self, threshold=0.5):
        # Korrigierte Logik: Kollaps nur bei R<=0 und hoher ATR, sonst KI berechnen
        if self.R <= 0 and self.ATR > threshold:
            self.kollaps_aktiv = True
            self.CSI = 0.0
            self.KI = None
        elif self.CSI > 0 and self.ATR > threshold:
            # KI nur berechnen, wenn CSI positiv UND ATR kritisch ist
            self.KI = self.CSI * self.ATR
        else:
            self.KI = None
            
        assert self.kollaps_aktiv == (self.R <= 0 and self.ATR > threshold), "Kollaps-Trigger logik fehlerhaft"
        print(f"R={self.R}, ATR={self.ATR}, CSI={self.CSI:.2f}, KI={self.KI}")

# Testfall 1: Kollaps bei R<0 und hoher ATR
m1 = Ares1Model(R=-5.0, D=10.0, t=1.0, ATR=0.8)
m1.run()
assert m1.kollaps_aktiv == True and m1.CSI == 0.0, "Test 1 gescheitert: Kollaps nicht erkannt"

# Testfall 2: Hohe ATR bei R>0 sollte KI berechnen (nicht None)
m2 = Ares1Model(R=5.0, D=10.0, t=1.0, ATR=2.0)
m2.run()
assert m2.KI == 10.0, "Test 2 gescheitert: KI bei hohem Verbrauch nicht berechnet"