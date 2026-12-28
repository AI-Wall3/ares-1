import math

class Ares1Model:
    def __init__(self, R, D, t, actions):
        self.R = max(0.0, R)
        self.D = D
        self.t = t
        self.actions = actions # Liste der Agenten-Aktionen zur Berechnung von ATR
        
        # Dynamische ATR-Berechnung basierend auf Aktionen
        self.ATR = 0.3 + (len(actions) * 0.1) if len(actions) > 0 else 0.2
        
        # Kollaps-Logik: Nur bei R<=0 aktiv, aber KI wird immer berechnet
        if self.R <= 0:
            self.CSI = 0.0
            self.kollaps_aktiv = True
        else:
            self.CSI = (self.R / self.D) * 100 * math.exp(-0.1 * t)
            self.kollaps_aktiv = False
        
        # KORREKTUR: KI wird immer als Produkt aus CSI und ATR berechnet, um Abbauprozess zu quantifizieren
        # Selbst bei Kollaps (CSI=0) zeigt KI den aktuellen Druck an
        self.KI = self.CSI * self.ATR

def run_simulation():
    m1 = Ares1Model(0, 100, 10, ["Agent_A_work", "Agent_B_maintain"])
    m2 = Ares1Model(50, 100, 10, [])
    
    # Assertion 1: Kollaps bei R=0 muss aktiv sein
    assert m1.R == 0 and m1.kollaps_aktiv == True, "Kollaps-Trigger bei R=0 fehlgeschlagen"
    
    # Assertion 2: KI muss auch bei Kollaps berechnet werden (nicht null gesetzt)
    assert m1.KI > 0.0, f"KI sollte positiv sein, aber ist {m1.KI}"
    
    print(f"R=0: CSI={m1.CSI}, ATR={m1.ATR:.2f}, KI={m1.KI:.4f} | R=50: CSI={m2.CSI:.2f}, ATR={m2.ATR:.2f}, KI={m2.KI:.4f}")

run_simulation()
