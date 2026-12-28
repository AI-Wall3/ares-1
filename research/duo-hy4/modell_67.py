import math

class Ares1Model:
    def __init__(self, R: float = 5.0):
        self.R = R
        self.puffer = -3.0
        self.is_autonome_krise = False

    def check_state(self):
        if self.puffer >= -self.R and self.puffer < 0:
            self.is_autonome_krise = True
            return "KRITISCH"
        elif self.puffer <= -self.R:
            return "KOLLAPSE"
        else:
            return "STABIL"

    def simulate_change(self, delta: float):
        self.puffer += delta
        state = self.check_state()
        print(f"Puffer nach {delta}: {state}")

model = Ares1Model(R=5.0)
model.simulate_change(2.0)  # puffer wird -1.0 (Stabil)
model.puffer = -3.0
result = model.check_state()
assert model.is_autonome_krise == True, "Krise bei -3.0 nicht erkannt"
print(f"Ergebnis: {result}")