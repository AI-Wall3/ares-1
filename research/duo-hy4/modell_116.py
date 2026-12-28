import math

class Ares1Simulator:
    def __init__(self):
        self.CRITICAL_LIMIT = 1.0
        self.TOLERANCE = 1e-9
        self.ALARM_ROT_THRESHOLD = 1.5
    
    def check_critical(self, workload):
        return abs(workload - self.CRITICAL_LIMIT) < self.TOLERANCE
    
    def check_alarm(self, rotation_speed):
        return rotation_speed > self.ALARM_ROT_THRESHOLD

def run_simulation():
    sim = Ares1Simulator()
    test_cases = [
        (1.0, False),      # Exakt im Limit -> True
        (1.0 + 1e-16, True), # Rundungsfehler -> True (Stabilität)
        (1.5, True),       # Alarmbereich -> True
    ]
    
    for w, expected in test_cases:
        result = sim.check_critical(w)
        assert result == expected, f"Fehler bei {w}: erwartet {expected}, erhielt {result}"
        print(f"workload={w:.10f}: {'KOLLAPSE' if result else 'OK'}")

if __name__ == "__main__":
    run_simulation()
