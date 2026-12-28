import math

class Ares1KrisenModell:
    def __init__(self):
        self.diff = 0.75
        self.effective_tolerance = 0.4
        self.simulated_crash = True
        self.collective_decision_made = False
        self.critical_threshold = 1.0
    
    def berechne_krisenzustand(self):
        if not self.simulated_crash:
            return 'NORMAL'
        if self.diff > self.effective_tolerance and not self.collective_decision_made:
            return 'CRITICAL'
        return 'STABLE'

if __name__ == "__main__":
    modell = Ares1KrisenModell()
    zustand = modell.berechne_krisenzustand()
    assert zustand == 'CRITICAL', "Krisenzustand muss CRITICAL sein"
    print(f"Ares1-Krisenzustand: {zustand}")