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
            # Physikalische Reaktion: Ressourcenzerstörung löst Kollaps aus
            self.CSI = 0.0
            self.kollaps_aktiv = True
            return self.CSI
        else:
            # Thermodynamische Abnahme der Effizienz über Zeit
            self.CSI = (self.R / self.D) * 100 * math.exp(-0.1 * self.t)
            if self.CSI < 0:
                self.CSI = 0.0
            return self.CSI

    def validiere_System(self):
        # Kritische Prüfung: Wenn Ressourcen zerstört sind, muss Kollaps aktiv sein
        if self.R <= 0 and not self.kollaps_aktiv:
            raise AssertionError("Kritischer Fehler: Ressourcenzerstörung ohne Kollaps-Protokoll")
        
        # Zusätzliche Validierung für positive Ressourcen
        if self.R > 0 and self.CSI < 0:
            raise AssertionError("CSI darf nicht negativ sein, wenn Ressourcen vorhanden sind")

    def ausfuehre_Simulation(self):
        try:
            self.berechne_CSI()
            self.validiere_System()
            status = 'KOLLAPS' if self.kollaps_aktiv else 'NORMAL'
            print(f"CSI(t={self.t}): {self.CSI:.2f}, Status: {status}")
        except AssertionError as e:
            print(f"SYSTEMABBRUCH: {e}")

# Testfall 1: Ressourcenzerstörung (R=0) - Muss Kollaps auslösen
m = Ares1Model(R=0, D=100, t=10)
m.ausfuehre_Simulation()
assert m.R <= 0 and m.kollaps_aktiv == True, "Testfall 1 gescheitert: Kollaps bei R=0 nicht ausgelöst"

# Testfall 2: Normale Bedingung (R>0) - Muss stabil bleiben
m2 = Ares1Model(R=50, D=100, t=10)
m2.berechne_CSI()
m2.validiere_System()
assert m2.R > 0 and m2.kollaps_aktiv == False, "Testfall 2 gescheitert: Kollaps bei R>0 aktiv"
print(f"CSI(t={m2.t}): {m2.CSI:.2f}, Status: {'KOLLAPS' if m2.kollaps_aktiv else 'NORMAL'}")

# Testfall 3: Grenzwert (R sehr klein) - Muss stabil bleiben
m3 = Ares1Model(R=0.01, D=100, t=10)
m3.berechne_CSI()
m3.validiere_System()
assert m3.R > 0 and m3.kollaps_aktiv == False, "Testfall 3 gescheitert: Kollaps bei R>0 aktiv"
print(f"CSI(t={m3.t}): {m3.CSI:.2f}, Status: {'KOLLAPS' if m3.kollaps_aktiv else 'NORMAL'}")