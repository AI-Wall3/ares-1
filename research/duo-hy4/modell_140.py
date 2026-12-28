import math

class Ares1State:
    def __init__(self, resource, required, is_critical, tolerance=0.0):
        self.r = resource
        self.req = required
        self.is_c = is_critical
        self.tol = tolerance

    def classify(self):
        if self.r <= 0:
            return "CRITICAL"
        if self.is_c and abs(self.r - self.req) > self.tol:
            return "CRITICAL"
        return "STABLE"

def test_logic():
    s1 = Ares1State(10.5, 10, True, 0.1)
    assert s1.classify() == "CRITICAL", "Überschuss > Tolerance muss CRITICAL sein"
    s2 = Ares1State(10.0, 10, True, 0.1)
    assert s2.classify() == "STABLE", "Exakte Gleichheit muss STABLE sein"
    print(f"Test 1 (Überschuss): {s1.classify()} | Test 2 (Exakt): {s2.classify()}")

if __name__ == "__main__":
    test_logic()
