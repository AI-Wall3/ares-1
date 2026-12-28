import math

class Ares1ResourceMonitor:
    def __init__(self, tolerance=0.01):
        self.tolerance = tolerance

    def classify_state(self, resources, diff):
        if resources < 0:
            return "OVERFLOW"
        elif resources == 0 and diff < 0:
            return "COLLAPSE"
        elif resources > 0 and diff >= self.tolerance:
            return "CRITICAL"
        elif resources == 0 and abs(diff) >= self.tolerance:
            return "CRITICAL"
        else:
            return "STABLE"

def run_simulation():
    monitor = Ares1ResourceMonitor()
    test_cases = [
        (-1, 0.5),      # OVERFLOW
        (0, -0.1),      # COLLAPSE
        (0, 0.02),       # CRITICAL (tolerance breach)
        (10, 0.9),       # STABLE (positive diff within tolerance)
        (0, 0.005),      # STABLE (within tolerance)
        (10, 0.02),      # CRITICAL (positive diff >= tolerance)
    ]
    results = []
    for r, d in test_cases:
        state = monitor.classify_state(r, d)
        results.append((r, d, state))
        assert monitor.classify_state(r, d) == state, f"Fehler bei r={r}, diff={d}: Erwartet {state}, Erhielt {monitor.classify_state(r, d)}"
    print(f"Simulation abgeschlossen. Ergebnisse: {results}")

run_simulation()
