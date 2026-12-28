import math

class Ares1CrisisModel:
    def __init__(self):
        self.simulated_crash = False
        self.active_compensation = False
        # Korrektur: Globale Variable ist nicht über das Objekt adressierbar, daher lokale Initialisierung als Referenz oder direkte Logik
        global global_effective_tolerance
        global_effective_tolerance = 0.5

    def run_validation(self) -> str:
        # Korrekte Logik: Nur CRITICAL wenn Crash JA und Kompensation NEIN
        if self.simulated_crash and not self.active_compensation:
            return "CRITICAL"
        elif self.simulated_crash and self.active_compensation:
            return "STABLE"
        else:
            return "NORMAL"

def main():
    model = Ares1CrisisModel()
    # Prüfung der globalen Variable direkt oder über Referenz
    assert global_effective_tolerance == 0.5, "Globale Initialisierung fehlgeschlagen"
    model.simulated_crash = True
    result = model.run_validation()
    print(f"Status: {result}")
    assert result == "CRITICAL", "Krisen-Schwellenkennzahl logik fehlerhaft"

if __name__ == "__main__":
    main()
