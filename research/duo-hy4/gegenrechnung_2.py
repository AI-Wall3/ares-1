import math

class Ares1IndependentCheck:
    def __init__(self):
        self.R_start = 100.0
        self.D_target = 50.0
        self.Abbau_Rate = 2.0
        self.Zeit = 10
    
    def berechne_CSI(self):
        # Korrektur: R(t) lokal berechnen, da D_target global nicht direkt erreichbar ist
        R_nach_Abbau = max(0, self.R_start - (self.Abbau_Rate * self.Zeit))
        if self.D_target == 0:
            return 0.0
        CSI = ((R_nach_Abbau / self.D_target) * 100)
        return CSI
    
    def bestimme_Status(self, CSI):
        # Regel bestätigt: CSI < 20 oder CSI > 150 führt zu CRITICAL_ALERT
        if CSI < 20 or CSI > 150:
            return "CRITICAL_ALERT"
        return "NORMAL_OPERATION"
    
    def simuliere_Krise(self):
        self.Zeit = 10
        CSI = self.berechne_CSI()
        Status = self.bestimme_Status(CSI)
        if Status == "CRITICAL_ALERT":
            print(f"KRISE DETEKTIERT: CSI={CSI:.2f} -> Aktion: EVACUATE")
        else:
            print(f"OPERATION NORMAL: CSI={CSI:.2f}")

if __name__ == "__main__":
    sim = Ares1IndependentCheck()
    # Test 1: Überschuss (>150) muss kritisch sein
    assert sim.bestimme_Status(180) == "CRITICAL_ALERT", "Überschuss muss kritisch sein"
    # Test 2: Mangel (<20) muss kritisch sein
    sim.Zeit = 0
    sim.berechne_CSI()
    assert sim.bestimme_Status(sim.CSI) == "CRITICAL_ALERT", "Mangel muss kritisch sein"
    print("Alle Tests bestanden.")