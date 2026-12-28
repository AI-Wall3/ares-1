import math

class Resource:
    def __init__(self, amount, required=0):
        self.amount = amount
        self.required = required
        self.overflow = False

    def classify(self):
        if self.amount <= 0:
            return "COLLAPSE"
        diff = abs(self.amount - self.required)
        if diff > 1.0:
            return "CRITICAL"
        return "STABLE"

    def check_overflow(self):
        if self.amount < 0:
            self.overflow = True
            print(f"Speicherüberlauf erkannt: {self.amount}")

r1 = Resource(10.5, 10)
r2 = Resource(-5.0, 0)
r3 = Resource(15.0, 10)

assert r1.classify() == "STABLE", "Übersuss muss STABLE sein"
assert r2.classify() == "COLLAPSE", "Mangel löst Kollaps aus"
assert r2.check_overflow(), "Negativer Wert löst Überlauf aus"
print(f"r1: {r1.classify()}, r2: {r2.classify()}, r3: {r3.classify()}")