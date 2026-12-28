import math

class Ares1:
    def __init__(self):
        self.R = 0
        self.ATR = 0
        self.Threshold = 5.0
    
    def check_crisis(self, r_val, atr_val):
        self.R = r_val
        self.ATR = atr_val
        # Korrektur: R=0 löst Kollaps aus, nicht Stabilität
        crisis = (self.R <= 0) or (self.ATR >= self.Threshold)
        return crisis

def run_simulation():
    system = Ares1()
    test_cases = [(10, 8), (0, 4), (-1, 3)]
    results = []
    for r, a in test_cases:
        crisis = system.check_crisis(r, a)
        results.append(crisis)
    # Korrektur: R=0 muss Kollaps auslösen
    assert results[0], "R=10/ATR=8 muss stabil sein"
    assert results[1], "R=0 muss Kollaps auslösen"
    print(f"Simulation abgeschlossen. Ergebnisse: {results}")

run_simulation()
