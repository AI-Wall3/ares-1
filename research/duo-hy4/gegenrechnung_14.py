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
        # Thermodynamische Regel: Kollaps bei Ressourcenleerstand oder Überschreitung des Schwellenwerts
        if self.R <= 0 or self.ATR >= self.Threshold:
            self.Collapse = True
        else:
            self.Collapse = False
        
        # KI aktiv nur wenn kein Kollaps droht und CSI > 0
        if not self.Collapse and self.CSI > 0:
            self.KI = "Aktiv"
        else:
            self.KI = None

    def run(self):
        # Szenario 1: Ressourcenleerstand -> Kollaps, KI=None
        m1 = Ares1Model(r=0, atr=5, csi=10, threshold=2)
        m1.evaluate()
        assert m1.Collapse == True and m1.KI is None, "Szenario 1: Ressourcenleerstand muss Kollaps und KI=None erzwingen"
        print(f"Test 1 (R=0): Collapse={m1.Collapse}, KI={m1.KI} -> OK")
        
        # Szenario 2: ATR >= Threshold -> Kollaps, KI=None
        m2 = Ares1Model(r=5, atr=6, csi=10, threshold=2)
        m2.evaluate()
        assert m2.Collapse == True and m2.KI is None, "Szenario 2: ATR>=Threshold muss Kollaps und KI=None erzwingen"
        print(f"Test 2 (ATR=6, Th=2): Collapse={m2.Collapse}, KI={m2.KI} -> OK")
        
        # Szenario 3: CSI>0 und kein Kollaps -> KI=Aktiv
        m3 = Ares1Model(r=5, atr=1, csi=10, threshold=2)
        m3.evaluate()
        assert m3.Collapse == False and m3.KI == "Aktiv", "Szenario 3: CSI>0 ohne Kollaps muss KI=Aktiv setzen"
        print(f"Test 3 (CSI=10, ATR=1): Collapse={m3.Collapse}, KI={m3.KI} -> OK")

if __name__ == "__main__":
    m = Ares1Model()
    m.run()
