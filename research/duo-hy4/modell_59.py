import math

class Ares1Model:
    def __init__(self, R):
        self.R = R
    
    def check_state(self, puffer):
        is_autonome_krise = puffer < -self.R
        is_kollaps = puffer <= -self.R
        return {'autonome_krise': is_autonome_krise, 'kollaps': is_kollaps}

def main():
    model = Ares1Model(R=5.0)
    test_cases = [-3.0, -6.0, 0.0]
    for p in test_cases:
        result = model.check_state(p)
        assert result['kollaps'] == (p <= -5.0), f"Kollaps-Fehler bei {p}"
        assert result['autonome_krise'] == (p < -5.0), f"Autonome Krise-Fehler bei {p}"
    print(f"Test mit Puffer={test_cases[0]}, R={model.R}: is_autonome_krise={result['autonome_krise']}, is_kollaps={result['kollaps']} - BESTAND")

if __name__ == "__main__":
    main()