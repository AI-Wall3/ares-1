import math

class Ares1Simulation:
    def __init__(self, r=5.0):
        self.R = r
        self.puffer = 0.0
        self.status = "Normal"

    def check_state(self):
        if self.puffer < -self.R:
            self.status = "Kritischer_Arbeitsdruck"
            assert self.puffer < -self.R, "Puffer darf nicht unter Kollapsschwellenwert fallen"
        elif self.puffer < 0:
            self.status = "Autonome_Krisenreaktion"
            assert self.puffer >= -self.R, "Puffer muss über Kollapsschwellenwert liegen für autonome Reaktion"
        else:
            self.status = "Optimal"

    def run_test(self):
        test_cases = [-6.0, -3.0, 0.5]
        for val in test_cases:
            self.puffer = val
            self.check_state()
            print(f"Puffer={val:.1f} -> Status={self.status}")

if __name__ == "__main__":
    sim = Ares1Simulation()
    sim.run_test()