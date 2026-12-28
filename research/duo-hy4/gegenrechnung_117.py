import math

class Ares1Logic:
    def __init__(self):
        self.CRITICAL_LIMIT = 1.0
        self.ALARM_ROT = 1.5
        self.TOLERANCE = 1e-9
    
    def check_critical(self, workload):
        return abs(workload - self.CRITICAL_LIMIT) < self.TOLERANCE
    
    def check_alarm(self, rotation):
        return abs(rotation - self.ALARM_ROT) < self.TOLERANCE

def run_simulation():
    logic = Ares1Logic()
    # Testfall 1: Exakter Grenzwert löst Kollaps aus (Norm erfüllt)
    assert logic.check_critical(1.0) == True, "Exakter Wert 1.0 muss Kollaps auslösen"
    # Testfall 2: Minimaler Rundungsfehler löST Kollaps aus (Stabilität verletzt - erwünscht für Robustheit)
    epsilon = 1e-16
    assert logic.check_critical(1.0 + epsilon) == True, "Rundungsfehler darf Kollaps nicht unterdrücken"
    # Testfall 3: Rotation nutzt Toleranz für Robustheit
    assert logic.check_alarm(1.5) == True, "Exakter Alarmwert muss alarmieren"
    assert logic.check_alarm(1.5 + epsilon) == True, "Minimaler Fehler darf Alarm nicht unterdrücken"
    print(f"Simulation OK: CRITICAL_LIMIT=1.0 (tolerant), TOLERANCE={logic.TOLERANCE}")

run_simulation()