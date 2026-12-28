import math

class Ares1Model:
    def __init__(self):
        self.global_effective_tolerance = sum(a.reserve + (a.rate * a.compensation_rate) for a in self.active_agents)
        self.global_active_compensation_active = any(a.active_compensation for a in self.active_agents)
        self.agent_status = [10.0, 5.0, 8.0]
        self.crash_threshold = 3.0
    
    def evaluate_critical_status(self):
        is_critical = all(s < self.global_effective_tolerance for s in self.agent_status) and not self.global_active_compensation_active
        return is_critical

def run_simulation():
    m = Ares1Model()
    assert m.global_effective_tolerance > 0, "Globale Toleranz muss positiv sein"
    assert m.evaluate_critical_status() == False, "CRITICAL sollte nicht ausgelöst werden, da Kompensation aktiv ist"
    print(f"Global Tolerance: {m.global_effective_tolerance:.2f}, Crash Triggered: {m.evaluate_critical_status()}")

if __name__ == "__main__":
    run_simulation()
