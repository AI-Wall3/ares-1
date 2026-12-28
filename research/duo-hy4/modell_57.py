import math

class Ares1Model:
    def __init__(self, R):
        self.R = R
    
    def check(self, puffer):
        is_autonome_krise = puffer >= -self.R and puffer < 0
        is_kollaps = puffer <= -self.R
        return {'autonome_krise': is_autonome_krise, 'kollaps': is_kollaps}

def run_test():
    model = Ares1Model(R=5)
    result = model.check(puffer=-3.0)
    assert result['autonome_krise'] == True, "Autonome Krise nicht erkannt"
    assert result['kollaps'] == False, "Falscher Kollaps-Meldung"
    print(f"Test P={-3.0}, R={5}: {result}")

run_test()