import math

class Ares1Core:
    def __init__(self):
        self.CRITICAL_LIMIT = 1.0
        self.TOLERANCE = 1e-9
    
    def check_status(self, workload):
        if abs(workload - self.CRITICAL_LIMIT) < self.TOLERANCE:
            return "COLLAPSE"
        elif workload == self.CRITICAL_LIMIT:
            return "STABLE"
        else:
            return "OPERATIONAL"

# Testfall: Exakter Wert (Stabil)
core = Ares1Core()
assert core.check_status(1.0) == "STABLE", "Exakter Wert muss stabil sein"
print("Test 1: Exakter Wert 1.0 ist STABLE")

# Testfall: Rundungsfehler (Kollaps)
float_error = 1.0 + 1e-10
assert core.check_status(float_error) == "COLLAPSE", "Rundungsfehler muss Kollaps auslösen"
print("Test 2: Rundungsfehler 1.0+1e-10 löst COLLAPSE aus")

# Testfall: Normaler Wert (Operational)
assert core.check_status(0.9) == "OPERATIONAL", "Normaler Wert muss operational sein"
print("Test 3: Wert 0.9 ist OPERATIONAL")

print("Alle Tests bestanden.")