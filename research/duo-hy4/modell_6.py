import math

class Ares1Model:
    def __init__(self, R, D, t):
        self.R = max(0.0, R)
        self.D = D
        self.t = t
        if self.R <= 0:
            self.CSI = 0.0
            self.kollaps_aktiv = True
        else:
            self.CSI = (self.R / self.D) * 100 * math.exp(-0.1 * t)
            self.kollaps_aktiv = False
        self.ATR = 0.5 if self.kollaps_aktiv else 0.2
        self.KI = 0.0 if self.kollaps_aktiv else (self.CSI * self.ATR)

def run_simulation():
    m1 = Ares1Model(0, 100, 10) # Testfall R=0
    m2 = Ares1Model(50, 100, 10) # Testfall R>0
    assert m1.R == 0 and m1.kollaps_aktiv == True and m1.CSI == 0.0, "Kollaps-Trigger bei R=0 fehlgeschlagen"
    assert m2.CSI > 0 and m2.kollaps_aktiv == False, "Stabilität bei R>0 fehlgeschlagen"
    print(f"R=0: CSI={m1.CSI}, KI={m1.KI} | R=50: CSI={m2.CSI:.2f}, KI={m2.KI:.2f}")

run_simulation()