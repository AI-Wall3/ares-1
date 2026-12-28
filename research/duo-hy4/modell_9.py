import math

class Ares1Sim:
    def __init__(self, R, ATR, CSI):
        self.R = R
        self.ATR = ATR
        self.CSI = CSI
        self.Threshold = 3.0
        self.Kollaps = False
        self.KI = None
        self.Ursache = None

    def run(self):
        # Thermodynamischer Kollaps-Trigger: R<=0 ODER (R>0 UND ATR>>Threshold)
        if self.R <= 0 or (self.R > 0 and self.ATR > self.Threshold):
            self.Kollaps = True
        else:
            # KI nur berechnen, wenn CSI>0 UND kein Kollaps droht
            if self.CSI > 0 and not self.Kollaps:
                self.KI = self.CSI * self.ATR
            else:
                self.KI = None
            # Krisenursache nur definiert, wenn CSI>0 (keine künstlichen Werte)
            if self.CSI > 0:
                self.Ursache = "Hohe Arbeitsteilungsrate"
        return self.R, self.ATR, self.CSI, self.Kollaps, self.KI, self.Ursache

    def assert_thermodynamic_consistency(self):
        # Prüfen: Bei R=5, ATR=4 (>>3) muss Kollaps=True sein
        r, a, c, k, ki, u = self.run(5, 4, 2)
        assert k == True, "Kollaps sollte bei hoher ATR und positivem R eintreten"
        # Prüfen: Bei R=10, ATR=2 (<=3) muss KI berechnet werden
        r, a, c, k, ki, u = self.run(10, 2, 5)
        assert ki == 10.0, "KI sollte bei CSI>0 und sicherem Zustand berechnet werden"

    def print_result(self):
        print(f"R={self.R}, ATR={self.ATR}, CSI={self.CSI}")
        print(f"Kollaps: {self.Kollaps}, KI: {self.KI}, Ursache: {self.Ursache}")