import math

class Ares1Model:
    def __init__(self, R, ATR, CSI, Threshold):
        self.R = R
        self.ATR = ATR
        self.CSI = CSI
        self.Threshold = Threshold
        self.collapse = self._check_collapse()
        self.ki = self._calculate_ki()
        self.crisis_cause = 'ATR' if self.CSI > 0 and not self.collapse else None
    
    def _check_collapse(self):
        return self.R <= 0 or (self.R > 0 and self.ATR >= self.Threshold)
    
    def _calculate_ki(self):
        if self.CSI > 0 and not self.collapse:
            return self.CSI * self.ATR
        return None

def run_test():
    m = Ares1Model(R=5, ATR=4, CSI=2, Threshold=3)
    assert m.collapse == True, 'Kollaps bei R>0 und ATR>=Threshold muss erkannt werden'
    assert m.ki is None, 'KI darf nicht berechnet werden wenn Kollaps droht'
    print(f"R={m.R}, ATR={m.ATR}, CSI={m.CSI}, Threshold={m.Threshold}")
    print(f"Kollaps: {m.collapse}, KI: {m.ki}, Ursache: {m.crisis_cause}")

if __name__ == "__main__":
    run_test()