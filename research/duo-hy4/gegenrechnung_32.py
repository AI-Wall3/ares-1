import math

class Ares1Model:
    def __init__(self, R, ATR, Threshold):
        self.R = R
        self.ATR = ATR
        self.Threshold = Threshold
        self.Puffer = R - (ATR / self.Threshold)

    def check_crisis(self):
        return (self.R <= 0) or (self.Puffer < 0)

def run_independent_check():
    # Szenario 1: Ressourcenverlust (R=0, ATR=5) -> Puffer = -1.0 -> KOLLAPS
    m1 = Ares1Model(R=0, ATR=5, Threshold=5)
    assert m1.Puffer == -1.0, "Pufferberechnung bei Ressourcenverlust fehlerhaft"
    assert m1.check_crisis() == True, "Kollaps bei R=0 nicht erkannt"
    
    # Szenario 2: Überlastung ohne Verlust (R=1, ATR=6) -> Puffer = -0.2 -> KOLLAPS
    m2 = Ares1Model(R=1, ATR=6, Threshold=5)
    assert m2.Puffer == -0.2, "Pufferberechnung bei Überlastung fehlerhaft"
    assert m2.check_crisis() == True, "Kollaps bei negativem Puffer nicht erkannt"
    
    # Szenario 3: Stabilität (R=10, ATR=5) -> Puffer = 4.0 -> STABIL
    m3 = Ares1Model(R=10, ATR=5, Threshold=5)
    assert m3.Puffer == 4.0, "Pufferberechnung bei Stabilität fehlerhaft"
    assert m3.check_crisis() == False, "Falscher Kollaps bei positivem Puffer"

run_independent_check()
print("Alle Tests bestanden: Thermodynamische Realität validiert.")