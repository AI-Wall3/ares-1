import math

class Ares1Sim:
    def __init__(self, R=5, ATR=6, Threshold=2, CSI=10):
        self.R = R
        self.ATR = ATR
        self.Threshold = Threshold
        self.CSI = CSI
        self.KI = None

    def check_collapse(self):
        return self.R <= 0 or self.ATR >= self.Threshold

    def run(self):
        if self.check_collapse():
            print(f"KOLLAPSE: R={self.R}, ATR={self.ATR} >= {self.Threshold}")
            return None
        if self.CSI > 0:
            print(f"KI_RECHNUNG: CSI={self.CSI}, Kollaps=Nein")
            return "KI_ACTIVE"
        return "NO_CSI"

    def assert_logic(self):
        collapse = self.check_collapse()
        ki_active = self.CSI > 0 and not collapse
        assert self.KI is None or (ki_active and self.KI == "KI_ACTIVE"), f"Logikfehler: Kollaps={collapse}, KI={self.KI}"
        print(f"ASSERTION: Kollaps={collapse}, KI={self.KI}")

sim = Ares1Sim()
sim.assert_logic()
sim.run()
