import math

class Ares1ResourceState:
    def __init__(self, current, target, tolerance=0.4):
        self.current = current
        self.target = target
        self.tolerance = tolerance
    
    def evaluate(self):
        if self.current < 0:
            return "OVERFLOW"
        diff = abs(self.current - self.target)
        if diff == 0 or diff <= self.tolerance:
            return "STABLE"
        return "CRITICAL"

# Gegenrechnung: Unabhängige Validierung der Regel
# Szenario 1: Negative Ressourcen (Physikalische Grenze)
state_overflow = Ares1ResourceState(-5.0, 1.0)
assert state_overflow.evaluate() == "OVERFLOW", "Negative Ressourcen müssen OVERFLOW auslösen"

# Szenario 2: Abweichung genau gleich Toleranzgrenze (Grenzfall)
# current=10.0, target=9.6 => diff=0.4, tolerance=0.4 => STABLE
state_boundary = Ares1ResourceState(10.0, 9.6)
assert state_boundary.evaluate() == "STABLE", "Abweichung gleich Toleranzgrenze muss STABLE sein"

# Szenario 3: Abweichung über Toleranz (Krisenfall)
state_critical = Ares1ResourceState(10.0, 9.2) # diff=0.8 > 0.4
assert state_critical.evaluate() == "CRITICAL", "Abweichung über Toleranz muss CRITICAL sein"

print(f"Test OVERFLOW (r=-5): {state_overflow.evaluate()} | Test STABLE (diff=tol): {state_boundary.evaluate()} | Test CRITICAL (diff>tol): {state_critical.evaluate()}")