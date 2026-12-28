import math

class Ares1Core:
    def __init__(self):
        self.CRITICAL_LIMIT = 1.0
        self.ALARM_ROT_THRESHOLD = 0.95
    
    def check_critical(self, workload):
        return workload == self.CRITICAL_LIMIT
    
    def check_alarm(self, workload):
        return abs(workload - self.ALARM_ROT_THRESHOLD) < 1e-9

core = Ares1Core()
workload_exact = 1.0
workload_float_error = 1.0 + 1e-16
assert core.check_critical(workload_exact) == True, "Exakter Wert muss Kollaps auslösen"
assert core.check_critical(workload_float_error) == False, "Float-Fehler darf keinen Kollaps auslösen"
print(f"CRITICAL_LIMIT: {core.check_critical(workload_exact)}, ALARM_ROT: {core.check_alarm(0.95 + 1e-10)}")