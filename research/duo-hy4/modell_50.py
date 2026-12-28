import math

class Ares1Model:
    def __init__(self, R=1):
        self.R = R
        self.Puffer = -5
        self.is_external_shock = False
        self.Trigger = 'Normal'
        self.KollapsStatus = False

    def berechne(self):
        if self.Puffer < 0 and not self.is_external_shock:
            self.Trigger = 'Kritischer_Arbeitsdruck'
            self.KollapsStatus = True
        elif self.Puffer >= 0:
            self.Trigger = 'Normal'
        else:
            self.Trigger = 'Schock'
        
        assert abs(self.Puffer) > self.R if self.Trigger == 'Kritischer_Arbeitsdruck' else True, "Assert-Fehler: Puffer-Wert und Trigger sind inkonsistent"
        return {"Puffer": self.Puffer, "Trigger": self.Trigger, "KollapsStatus": self.KollapsStatus}

if __name__ == "__main__":
    m = Ares1Model()
    result = m.berechne()
    print(f"Ergebnis: {result}")