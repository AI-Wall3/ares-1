import math

class Ares1Core:
    def __init__(self):
        self.CRITICAL_LIMIT = 1.0
        self.ALARM_ROT_THRESHOLD = 0.95
    
    def check_critical(self, workload):
        # Nur exakte Gleichheit löst Kollaps aus (Norm: 'nur exakte Werte lösen Kollaps')
        return workload == self.CRITICAL_LIMIT
    
    def check_alarm(self, workload):
        # Toleranz für Alarm-Rotation zur Vermeidung von False Positives
        return abs(workload - self.ALARM_ROT_THRESHOLD) < 1e-9

# Unabhängige Simulation
core = Ares1Core()

# Szenario 1: Exakter Wert (sollte KOLLAPS auslösen)
workload_exact = 1.0
result_exact = core.check_critical(workload_exact)
print(f"Test 1 - Exakt 1.0: {'KOLLAPS' if result_exact else 'STABIL'}")
assert result_exact == True, "Exakter Wert MUSS Kollaps auslösen"

# Szenario 2: Float-Fehler (sollte STABIL bleiben)
workload_error = 1.0 + 1e-16
result_error = core.check_critical(workload_error)
print(f"Test 2 - Fehler 1e-16: {'KOLLAPS' if result_error else 'STABIL'}")
assert result_error == False, "Float-Fehler MUSS stabil bleiben"

# Szenario 3: Toleranzgrenze für ALARM_ROT
alarm_val = 0.95 + 1e-10
alarm_res = core.check_alarm(alarm_val)
print(f"Test 3 - Alarm-Toleranz: {'ALARM' if alarm_res else 'STABIL'}")
assert alarm_res == True, "Wert innerhalb Toleranz MUSS Alarm auslösen"

# Ausgabe zur Validierung
print(f"CRITICAL_LIMIT (exakt): {result_exact}")
print(f"CRITICAL_LIMIT (fehlerhaft): {result_error}")
print(f"ALARM_ROT (tolerant): {alarm_res}")