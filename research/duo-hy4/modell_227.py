import math

class Agent:
    def __init__(self, reserve, rate, active_compensation):
        self.reserve = reserve
        self.rate = rate
        self.active_compensation = active_compensation

def simulate_ares1():
    agents = [Agent(10, 0.5, True), Agent(8, 0.3, False)]
    global_effective_tolerance = sum(a.reserve + (a.rate * a.active_compensation) for a in agents)
    
    def evaluate_critical_status():
        return all(a.reserve < global_effective_tolerance for a in agents) and not any(a.active_compensation for a in agents)
    
    assert global_effective_tolerance == 12.5, "Toleranzberechnung fehlerhaft"
    assert evaluate_critical_status() == False, "CRITICAL ausgelöst ohne Notwendigkeit"
    print(f"Global Tolerance: {global_effective_tolerance}, Crash: {evaluate_critical_status()}")

simulate_ares1()
