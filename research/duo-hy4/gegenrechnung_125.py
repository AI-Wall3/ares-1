import math

class Ares1Core:
    def __init__(self):
        self.CRITICAL_LIMIT = 1.0
        self.TOLERANCE = 1e-9
    
    def check_state(self, workload):
        # Korrektur: Exakt == STABLE, Abweichung < TOLERANCE -> OPERATIONAL, >= TOLERANCE -> COLLAPSE
        if workload == self.CRITICAL_LIMIT:
            return "STABLE"
        elif abs(workload - self.CRITICAL_LIMIT) >= self.TOLERANCE:
            return "COLLAPSE"
        else:
            return "OPERATIONAL"

# Testfälle nach Korrektur
core = Ares1Core()
assert core.check_state(1.0) == "STABLE", "Exakter Wert muss stabil sein"
assert core.check_state(1.0 + 1e-10) == "OPERATIONAL", "Kleine Abweichung bleibt stabil/operativ, Kollaps erst bei >= TOLERANCE"
print(f"Systemstatus bei 1.0: {core.check_state(1.0)}")
print(f"Systemstatus bei 1.0+1e-10: {core.check_state(1.0 + 1e-10)}")
