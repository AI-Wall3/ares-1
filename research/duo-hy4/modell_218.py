import math
from typing import Optional

class Ares1CrisisModel:
    def __init__(self):
        global global_effective_tolerance
        global_effective_tolerance = 0.5  # Globale Initialisierung nach Korrektur
        self.simulated_crash = False
        self.active_compensation = False

    def run_validation(self) -> str:
        if self.simulated_crash and not self.active_compensation:
            return "CRITICAL"
        elif self.simulated_crash and self.active_compensation:
            return "STABLE"
        else:
            return "NORMAL"

def main():
    model = Ares1CrisisModel()
    assert model.global_effective_tolerance == 0.5, "Globale Initialisierung fehlgeschlagen"
    model.simulated_crash = True
    result = model.run_validation()
    print(f"Status: {result}")
    assert result == "CRITICAL", "Krisen-Schwellenkennzahl logik fehlerhaft"

if __name__ == "__main__":
    main()
