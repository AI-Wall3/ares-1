import math

class Ares1Model:
    def __init__(self):
        self.R = 100.0  # Ressourcen (Liter)
        self.D = 80.0  # Bedarf (Liter/Tag)
        self.t = 0     # Zeit in Tagen
        self.CSI = 0   # CSI Index
    
    def calculate(self):
        if self.t == 0:
            self.CSI = (self.R / self.D) * 100
        else:
            self.R -= 5.0  # Verbrauch pro Tag
            self.D += 2.0  # Steigender Bedarf
            self.CSI = (self.R / self.D) * 100
        return self.CSI
    
    def check_crisis(self):
        # KORREKTUR: CSI > 150 ist kritisch (Verrottung/Ressourcenstau), CSI < 20 ist kritisch (Mangel)
        if self.CSI < 20:
            return "CRITICAL_ALERT"
        elif self.CSI > 150:
            return "CRITICAL_ALERT" # Korrektur: War 'EFFICIENCY_PENALTY'
        else:
            return "NORMAL_OPERATION"

# Initialisierung und Simulation
m = Ares1Model()
m.calculate()
print(f"Tag {m.t}: CSI={m.CSI:.2f}, Status={m.check_crisis()}")
m.t += 1
m.calculate()
print(f"Tag {m.t}: CSI={m.CSI:.2f}, Status={m.check_crisis()}")
assert m.CSI > 0, "CSI muss positiv sein"
assert m.check_crisis() in ["CRITICAL_ALERT", "NORMAL_OPERATION"], "Statuslogik ist fehlerhaft"
print("Simulation abgeschlossen.")