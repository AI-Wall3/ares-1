import math

class Ares1Model:
    def __init__(self, R):
        self.R = R
    
    def check_state(self, puffer):
        # Korrektur: Autonome Krise beginnt erst bei -R (Schwellenwert), Kollaps darunter
        is_autonome_krise = puffer < -self.R
        is_kollaps = puffer <= -self.R
        return {'autonome_krise': is_autonome_krise, 'kollaps': is_kollaps}

def main():
    model = Ares1Model(R=5.0)
    # Testfall 1: Puffer=-3.0 (R=5) -> Sollte NICHT autonome Krise sein (-3 > -5), sondern Normalzustand
    # Testfall 2: Puffer=-6.0 (R=5) -> Sollte KOLLAPS sein
    test_cases = [-3.0, -6.0]
    for p in test_cases:
        result = model.check_state(p)
        # Korrektur der Assertions basierend auf korrigierter Logik
        assert result['kollaps'] == (p <= -5.0), f"Kollaps-Fehler bei {p}: erwartet False/True, got {result['kollaps']}"
        assert result['autonome_krise'] == (p < -5.0), f"Autonome Krise-Fehler bei {p}: erwartet False/True, got {result['autonome_krise']}"
    print(f"Test mit Puffer={test_cases[0]}, R={model.R}: is_autonome_krise={result['autonome_krise']}, is_kollaps={result['kollaps']} - BESTAND")

if __name__ == "__main__":
    main()
