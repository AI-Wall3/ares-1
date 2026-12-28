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

# Testfälle aus Dialog
state1 = Ares1ResourceState(10.0, 0.5) # diff=9.5 -> CRITICAL (B sagt STABLE? Nein, B sagt 0.5>0.4 ist falsch, 9.5>0.4 ist CRITICAL)
# Korrektur: B hat Testfall (10.0, 0.4) als CRITICAL gefordert, aber mathematisch bei diff=0.4 und tolerance=0.4 sollte es STABLE sein.
# B sagt: "Testfall (10.0, 0.4) wird fälschlicherweise als CRITICAL klassifiziert..."
# Das bedeutet: Wenn diff == tolerance, dann STABLE.
state2 = Ares1ResourceState(10.0, 9.6) # diff=0.4 -> STABLE
state3 = Ares1ResourceState(-5.0, 1.0) # r<0 -> OVERFLOW

assert state3.evaluate() == "OVERFLOW", "Negative Ressourcen müssen OVERFLOW auslösen"
assert state2.evaluate() == "STABLE", "Abweichung gleich Toleranzgrenze muss STABLE sein"
print(f"Test 1 (r=-5): {state3.evaluate()} | Test 2 (diff=0.4): {state2.evaluate()}")