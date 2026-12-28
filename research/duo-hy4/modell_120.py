import math

class Ares1Core:
    def __init__(self):
        self.CRITICAL_LIMIT = 1.0
        self.ALARM_ROT = 1.0
        self.workload = 1.0 + 1e-16
        self.status = "STABLE"
    
    def check_critical(self):
        if abs(self.workload - self.CRITICAL_LIMIT) < 1e-9:
            self.status = "CRITICAL_COLLAPSE"
            return True
        return False
    
    def check_alarm(self):
        if self.workload == self.ALARM_ROT:
            self.status = "ALARM_ROT"
            return True
        return False

core = Ares1Core()
print(f"Workload: {core.workload}")
assert core.check_critical() == True, "Toleranzformel muss Kollaps bei 1.0+1e-16 auslösen"
assert core.check_alarm() == False, "Exakte Prüfung für ALARM_ROT muss fehlschlagen"
print("Test erfolgreich: Toleranzformel aktiviert")