import math

class Ares1Sim:
    def __init__(self, R, ATR, Threshold):
        self.R = R
        self.ATR = ATR
        self.Threshold = Threshold
        # Bestätigung der Regel: Kollaps bei Ressourcenerschöpfung oder Überlastung
        self.Collapse = (self.R <= 0) or (self.ATR >= self.Threshold)
    
    def run(self):
        if self.Collapse:
            return None
        return "KI_Aktiv"

# Szenario 1: Ressourcenerschöpfung (R=0, ATR=1, Threshold=2)
sim1 = Ares1Sim(R=0, ATR=1, Threshold=2)
assert sim1.Collapse == True, f"Szenario 1 Fehlschlag: Erwartete Kollaps-Bedingung R<=0 nicht erkannt"
print(f"Status: {'KOLLAPSE' if sim1.Collapse else 'STABIL'} (R={sim1.R}, ATR={sim1.ATR})")

# Szenario 2: Überlastung (R=5, ATR=6, Threshold=2)
sim2 = Ares1Sim(R=5, ATR=6, Threshold=2)
assert sim2.Collapse == True, f"Szenario 2 Fehlschlag: Erwartete Kollaps-Bedingung ATR>=Threshold nicht erkannt"
print(f"Status: {'KOLLAPSE' if sim2.Collapse else 'STABIL'} (R={sim2.R}, ATR={sim2.ATR})")

# Szenario 3: Stabilität (R=10, ATR=1, Threshold=2)
sim3 = Ares1Sim(R=10, ATR=1, Threshold=2)
assert sim3.Collapse == False, f"Szenario 3 Fehlschlag: Erwartete Stabilität nicht erkannt"
print(f"Status: {'KOLLAPSE' if sim3.Collapse else 'STABIL'} (R={sim3.R}, ATR={sim3.ATR})")