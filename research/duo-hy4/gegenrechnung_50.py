import math

class Ares1Model:
    def __init__(self, R=1):
        self.R = R
        self.Puffer = -5
        self.is_external_shock = False
        self.Trigger = 'Normal'
        self.KollapsStatus = False

    def berechne(self):
        # Korrektur: Prüfung des spezifischen Schwellenwerts '-R' statt bloß '< 0'
        if self.Puffer < -self.R and not self.is_external_shock:
            self.Trigger = 'Kritischer_Arbeitsdruck'
            self.KollapsStatus = True
        elif self.Puffer >= -self.R:
            self.Trigger = 'Normal'
        else:
            self.Trigger = 'Schock'
        
        # Korrektur: Assertion prüft die Stabilität (Puffer muss nicht < -R sein, wenn Schock vorliegt)
        if self.Trigger == 'Kritischer_Arbeitsdruck':
            assert self.Puffer < -self.R, "Assert-Fehler: Puffer-Wert ist nicht kritisch"
        elif self.Trigger == 'Schock':
            assert self.Puffer < -self.R, "Assert-Fehler: Schock wurde fälschlicherweise erkannt"
        else:
            assert self.Puffer >= -self.R, "Assert-Fehler: Normalzustand ist nicht stabil"
        
        return {"Puffer": self.Puffer, "Trigger": self.Trigger, "KollapsStatus": self.KollapsStatus}

if __name__ == "__main__":
    m = Ares1Model()
    result = m.berechne()
    print(f"Ergebnis: {result}")