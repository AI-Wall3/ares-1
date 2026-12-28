import math

class Ares1KrisenModell:
    def __init__(self):
        self.diff = 0.75
        self.effective_tolerance = 0.4
        self.simulated_crash = True
        self.collective_decision_made = False
        # Dynamische Toleranz: Sinkt bei Crash um 30%, wenn keine Entscheidung getroffen wurde
        self.dynamic_tolerance = self.effective_tolerance * (1 - 0.3 if self.simulated_crash and not self.collective_decision_made else 0)
        
    def berechne_krisenzustand(self):
        # Korrektur: Prüfe, ob der Unterschied die dynamische Toleranz überschreitet
        # UND ob ein Krisenereignis aktiv ist (simulated_crash)
        # UND keine kollektive Entscheidung vorliegt
        if not self.simulated_crash:
            return 'NORMAL'
        if self.diff > self.dynamic_tolerance and not self.collective_decision_made:
            return 'CRITICAL'
        return 'STABLE'

if __name__ == "__main__":
    modell = Ares1KrisenModell()
    zustand = modell.berechne_krisenzustand()
    # Assert 1: Validiert, dass CRITICAL ausgelöst wird, wenn diff > dynamische Toleranz bei Crash
    assert zustand == 'CRITICAL', "Krisenzustand muss CRITICAL sein, da diff (0.75) > dynamische Toleranz (0.28) und kein Konsens vorliegt"
    # Assert 2: Validiert, dass STABLE zurückgegeben wird, wenn collective_decision_made=True (Norm-Compliance)
    modell.collective_decision_made = True
    zustand_neu = modell.berechne_krisenzustand()
    assert zustand_neu == 'STABLE', "Krisenzustand muss STABLE sein, sobald kollektive Entscheidung getroffen wurde"
    print(f"Ares1-Krisenzustand: {zustand}")
