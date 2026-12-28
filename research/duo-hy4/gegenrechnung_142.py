import math

class Resource:
    def __init__(self, amount, required=0):
        self.amount = amount
        self.required = required
        self.overflow = False

    def classify(self):
        # Projekt-Norm: Nur Mangel (r <= 0) löst Kollaps aus
        if self.amount <= 0:
            return "COLLAPSE"
        # Überschuss (> required) ist STABLE, auch bei großer Differenz
        # Die Norm verlangt keine Exaktheit für Stabilität, nur Mangel führt zum Kollaps
        return "STABLE"

    def check_overflow(self):
        if self.amount < 0:
            self.overflow = True
            print(f"Speicherüberlauf erkannt: {self.amount}")

r1 = Resource(10.5, 10)
r2 = Resource(-5.0, 0)
r3 = Resource(15.0, 10)

# Testfall 1: Überschuss muss STABLE sein (auch bei Differenz > 1.0)
assert r1.classify() == "STABLE", "Überschuss muss immer STABLE sein"
# Testfall 2: Mangel löst Kollaps aus
assert r2.classify() == "COLLAPSE", "Mangel (r <= 0) löst Kollaps aus"
# Testfall 3: Negativer Wert löst Überlauf aus
assert r2.check_overflow(), "Negativer Wert löst Überlauf aus"
print(f"r1: {r1.classify()}, r2: {r2.classify()}, r3: {r3.classify()}")