import math

class Ares1Model:
    def __init__(self, R, ATR, Threshold):
        self.R = R
        self.ATR = ATR
        self.Threshold = Threshold
        self.Puffer = R - (ATR / self.Threshold)

    def check_crisis(self):
        return (self.R <= 0) or (self.Puffer < 0)

def run_simulation():
    # Testfall: R=1, ATR=6, Threshold=5 -> Puffer = -0.2 -> Kollaps
    m = Ares1Model(R=1, ATR=6, Threshold=5)
    assert m.Puffer == -0.2, "Pufferberechnung fehlerhaft"
    assert m.check_crisis() == True, "Kollaps bei negativem Puffer nicht erkannt"
    print(f"Status: KOLLAPS (R={m.R}, ATR={m.ATR}, Puffer={m.Puffer})")

run_simulation()