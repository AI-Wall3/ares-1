import math

class Ares1Simulator:
    def __init__(self):
        self.CRITICAL_LIMIT = 1.0
        # TOLERANCE wird für ALARM_ROT verwendet, nicht für CRITICAL_LIMIT
        self.ALARM_TOLERANCE = 1e-9
    
    def check_critical(self, workload):
        # Korrektur: Nur exakte Werte lösen Kollaps aus
        return workload == self.CRITICAL_LIMIT
    
    def check_alarm(self, rotation_speed):
        # Toleranz nur für Alarm-Schwellenwerte nutzen
        return abs(rotation_speed - self.ALARM_TOLERANCE) < 1e-9 or rotation_speed > 1.5

def run_simulation():
    sim = Ares1Simulator()
    test_cases = [
        (1.0, True),       # Exakt im Limit -> KOLLAPSE
        (1.0 + 1e-16, False), # Rundungsfehler -> OK (Stabilität)
        (1.5, True),       # Alarmbereich -> ALARM
    ]
    
    for w, expected in test_cases:
        result = sim.check_critical(w)
        assert result == expected, f"Fehler bei {w}: erwartet {expected}, erhielt {result}"
        print(f"workload={w:.10f}: {'KOLLAPSE' if result else 'OK'}")

if __name__ == "__main__":
    run_simulation()
