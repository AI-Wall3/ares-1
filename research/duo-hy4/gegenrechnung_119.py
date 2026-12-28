import math

class Ares1Core:
    def __init__(self):
        self.CRITICAL_LIMIT = 1.0
        self.ALARM_ROT = 0.95
        # Korrektur: Toleranz für CRITICAL_LIMIT wird entfernt, strikte Prüfung erforderlich
        
    def check_critical(self, workload):
        return workload == self.CRITICAL_LIMIT  # Korrigierte Logik: exakte Gleichheit
    
    def check_alarm(self, angle):
        return abs(angle - self.ALARM_ROT) == 0.0

core = Ares1Core()
# Test exakter Wert (soll Kollaps auslösen)
assert core.check_critical(1.0) == True, "Exakter Wert muss Kollaps auslösen"
# Test Rundungsfehler (soll NICHT Kollaps auslösen)
error_val = 1.0 + 1e-16
assert not core.check_critical(error_val), "Rundungsfehler darf keinen Kollaps auslösen"
print(f"CRITICAL_LIMIT: {core.check_critical(1.0)}, STRICT_CHECK=True")
print(f"ALARM_ROT (exakt): {core.check_alarm(0.95)}, EXACT_CHECK=True")