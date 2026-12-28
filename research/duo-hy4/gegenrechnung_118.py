import math

class Ares1Core:
    def __init__(self):
        self.CRITICAL_LIMIT = 1.0
        self.ALARM_ROT = 0.95
        self.TOLERANCE = 1e-9
    
    def check_critical(self, workload):
        return abs(workload - self.CRITICAL_LIMIT) < self.TOLERANCE
    
    def check_rotation(self, angle):
        return abs(angle - self.ALARM_ROT) < self.TOLERANCE

def run_simulation():
    core = Ares1Core()
    test_values = [1.0, 1.0 + 1e-16, 0.99]
    results = []
    for val in test_values:
        c_res = core.check_critical(val)
        r_res = core.check_rotation(val)
        results.append((val, c_res, r_res))
    
    assert results[0][1] == True, "Exakter Wert 1.0 muss Kollaps auslösen"
    assert results[1][1] == False, "Wert 1.0 + 1e-16 darf keinen Kollaps auslösen"
    print(f"Simulation abgeschlossen: {results}")

if __name__ == "__main__":
    run_simulation()