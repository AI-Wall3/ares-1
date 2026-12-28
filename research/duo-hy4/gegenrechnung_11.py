import math

class Ares1Model:
    def __init__(self, R, ATR, CSI, Threshold):
        self.R = R
        self.ATR = ATR
        self.CSI = CSI
        self.Threshold = Threshold
        self.collapse = self._check_collapse()
        self.ki = self._calculate_ki()
        # Korrektur: Krisenursache nur wenn Kollaps droht und CSI>0, sonst None
        self.crisis_cause = 'ATR' if self.CSI > 0 and self.collapse else None

    def _check_collapse(self):
        # Konsistente Regel aus H11/H10: Kollaps bei R<=0 ODER (R>0 UND ATR>=Threshold)
        return self.R <= 0 or (self.R > 0 and self.ATR >= self.Threshold)

    def _calculate_ki(self):
        # KI darf nur berechnet werden wenn CSI>0 UND kein Kollaps droht
        if self.CSI > 0 and not self.collapse:
            return self.CSI * self.ATR
        return None

def run_test():
    # Szenario 1: R>0, ATR>=Threshold -> Kollaps=True, KI=None
    m1 = Ares1Model(R=5, ATR=4, CSI=2, Threshold=3)
    assert m1.collapse == True, 'Kollaps bei R>0 und ATR>=Threshold muss erkannt werden'
    assert m1.ki is None, 'KI darf nicht berechnet werden wenn Kollaps droht'
    
    # Szenario 2: R>0, ATR < Threshold -> Kollaps=False, KI berechenbar
    m2 = Ares1Model(R=5, ATR=2, CSI=3, Threshold=3)
    assert m2.collapse == False, 'Kollaps darf nicht eintreten wenn ATR < Threshold'
    assert m2.ki == 6, f'KI muss berechnet werden: {m2.CSI * m2.ATR}'

if __name__ == "__main__":
    run_test()
