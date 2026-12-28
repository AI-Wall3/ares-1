import math

class Ares1Model:
    def __init__(self):
        # Korrekte globale Initialisierung basierend auf aktiven Agenten
        self.active_agents = [
            type('Agent', (), {'reserve': 5.0, 'rate': 2.0, 'active_compensation': True})(),
            type('Agent', (), {'reserve': 3.0, 'rate': 1.0, 'active_compensation': False})()
        ]
        self.global_effective_tolerance = sum(a.reserve + (a.rate * a.active_compensation) for a in self.active_agents)
        self.agent_status = [4.0, 2.5]
        self.crash_threshold = 3.0
    
    def evaluate_critical_status(self):
        # Prüfen: Alle Agenten unter Toleranz UND keine aktive Kompensation
        is_critical = all(s < self.global_effective_tolerance for s in self.agent_status) and not any(a.active_compensation for a in self.active_agents)
        return is_critical

def run_simulation():
    m = Ares1Model()
    # Test 1: Toleranz muss positiv sein und basierend auf Aggregation berechnet werden
    assert m.global_effective_tolerance > 0, "Globale Toleranz muss positiv sein"
    # Test 2: CRITICAL sollte NICHT ausgelöst werden, da aktive Kompensation existiert (Agent 1)
    assert m.evaluate_critical_status() == False, "CRITICAL sollte nicht ausgelöst werden, da aktive Kompensation vorliegt"
    print(f"Global Tolerance: {m.global_effective_tolerance:.2f}, Crash Triggered: {m.evaluate_critical_status()}")

if __name__ == "__main__":
    run_simulation()
