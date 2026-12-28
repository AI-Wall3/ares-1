import math

class Ares1Core:
    def __init__(self):
        self.CRITICAL_LIMIT = 1.0
        self.ALARM_ROT = 0.8
    
    def check_critical(self, workload):
        return abs(workload - self.CRITICAL_LIMIT) < 1e-9
    
    def check_alarm(self, value):
        return abs(value - self.ALARM_ROT) < 1e-9

core = Ares1Core()
workload_exact = 1.0
workload_float_err = 1.0 + 1e-16
assert core.check_critical(workload_exact) == False, "Exakte Werte dürfen nicht kollabieren"
assert core.check_critical(workload_float_err) == True, "Rundungsfehler müssen Kollaps auslösen"
print(f"Kollaps bei {workload_float_err}: {'JA' if core.check_critical(workload_float_err) else 'NEIN'}")