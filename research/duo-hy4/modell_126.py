import math

class Ares1Workload:
    CRITICAL_LIMIT = 1.0
    TOLERANCE = 1e-9
    
def check_state(self, workload):
    if workload == self.CRITICAL_LIMIT:
        return "COLLAPSE"
    elif abs(workload - self.CRITICAL_LIMIT) < self.TOLERANCE:
        return "OPERATIONAL"
    else:
        return "STABLE"

# Testfälle
test_cases = [
    (1.0, "COLLAPSE"),
    (1.0 + 1e-10, "OPERATIONAL"),
    (2.0, "STABLE")
]

agent = Ares1Workload()
for w, expected in test_cases:
    result = agent.check_state(w)
    assert result == expected, f"Fehler bei {w}: erwartet {expected}, erhielt {result}"
print("Alle Tests bestanden. Logik: Exakt=Kollaps, Toleranz=Operativ, Anderes=Stabil.")