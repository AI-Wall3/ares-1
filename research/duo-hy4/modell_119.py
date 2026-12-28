import math

class Ares1Core:
    def __init__(self):
        self.CRITICAL_LIMIT = 1.0
        self.ALARM_ROT = 0.95
        self.TOLERANCE = 1e-9
    
    def check_critical(self, workload):
        return abs(workload - self.CRITICAL_LIMIT) < self.TOLERANCE
    
    def check_alarm(self, angle):
        return abs(angle - self.ALARM_ROT) == 0.0

core = Ares1Core()
# Test exakter Wert (soll Kollaps auslösen)
assert core.check_critical(1.0) == True, "Exakter Wert muss Kollaps auslösen"
# Test Rundungsfehler (soll NICHT Kollaps auslösen)
error_val = 1.0 + 1e-16
assert not core.check_critical(error_val), "Rundungsfehler darf keinen Kollaps auslösen"
print(f"CRITICAL_LIMIT: {core.check_critical(1.0)}, TOLERANCE=1e-9")
print(f"ALARM_ROT (exakt): {core.check_alarm(0.95)}, EXACT_CHECK=True")