import math

class Ares1Model:
    def __init__(self, R, D, t):
        self.R = R
        self.D = D
        self.t = t
        self.CSI = 0.0
        self.kollaps_aktiv = False

    def berechne_CSI(self):
        if self.R <= 0:
            self.CSI = 0.0
            self.kollaps_aktiv = True
            return self.CSI
        else:
            self.CSI = max(0.0, (self.R / self.D) * 100 * math.exp(-0.1 * self.t))
            return self.CSI

    def validiere_System(self):
        assert self.R >= 0 or self.kollaps_aktiv, "Ressourcen dürfen nicht negativ sein; Kollaps muss aktiv sein, wenn R=0"
        if not self.kollaps_aktiv and self.R <= 0:
            raise AssertionError("Kritischer Fehler: Ressourcenzerstörung ohne Kollaps-Protokoll")

    def ausfuehre_Simulation(self):
        try:
            self.berechne_CSI()
            self.validiere_System()
            print(f"CSI(t={self.t}): {self.CSI:.2f}, Status: {'KOLLAPS' if self.kollaps_aktiv else 'NORMAL'}")
        except AssertionError as e:
            print(f"SYSTEMABBRUCH: {e}")

# Testfall 1: Ressourcenzerstörung (R=0)
m = Ares1Model(R=0, D=100, t=10)
m.ausfuehre_Simulation()

# Testfall 2: Normale Bedingung
m2 = Ares1Model(R=50, D=100, t=10)
m2.berechne_CSI()
m2.validiere_System()
print(f"CSI(t={m2.t}): {m2.CSI:.2f}, Status: {'KOLLAPS' if m2.kollaps_aktiv else 'NORMAL'}")