import math

class Ares1Sim:
    def __init__(self):
        self.R = 5.0  # Ressourcen (positiv, aber kritisch)
        self.ATR = 2.0  # Arbeitsteilungsrate (hoch)
        self.CSI = 3.0  # Kritische Stabilitätsindikator
        self.Threshold = 1.5
        self.KI = None
        self.kollaps_aktiv = False
    
    def berechne_zustand(self):
        # Kollaps-Trigger: R<=0 ODER (R>0 UND ATR sehr hoch) - vereinfacht hier auf den Fall hoher ATR bei positivem R
        if self.R <= 0:
            self.kollaps_aktiv = True
            self.RSI = 0.0
            self.KI = None
        elif self.ATR > self.Threshold and self.CSI > 0:
            # Thermodynamischer Warnwert: Hoher Verbrauch bei positiver Reserve
            self.kollaps_aktiv = True
            self.RSI = 0.0
            self.KI = None # Keine KI-Wert mehr, da Kollaps droht
        else:
            self.RSI = self.R / (self.ATR + 1e-9)
            if self.CSI > 0 and self.ATR <= self.Threshold:
                self.KI = self.CSI * self.ATR
            else:
                self.KI = None
        
        # Prüfen ob Kollaps aktiv ist und KI berechnen
        if not self.kollaps_aktiv and self.CSI > 0 and self.ATR <= self.Threshold:
            self.KI = self.CSI * self.ATR
        else:
            self.KI = None
    
    def run(self):
        self.berechne_zustand()
        print(f"R={self.R}, ATR={self.ATR}, CSI={self.CSI}")
        print(f"Kollaps aktiv: {self.kollaps_aktiv}")
        print(f"KI Wert: {self.KI}")

# Testfall: R=5, ATR=2 (hoher Verbrauch), CSI=3
sim = Ares1Sim()
sim.run()
assert sim.R == 5.0, "Ressourcen müssen 5 sein"
assert sim.KI is None, f"KI muss None sein bei hohem ATR (2 > 1.5), aber war {sim.KI}"
print("Test erfolgreich: Hoher Verbrauch führt zu None statt falscher KI-Wert")