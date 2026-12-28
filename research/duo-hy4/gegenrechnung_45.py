import math

class Ares1Model:
    def __init__(self, resources, atr_old):
        self.R = resources
        self.ATR_old = atr_old
        self.Puffer = self.R - (self.ATR_old * 0.5)
        
    def calculate_atr(self):
        if self.Puffer < 0:
            self.ATR_neu = 0
        else:
            self.ATR_neu = max(0, self.R)
        return self.ATR_neu

# Testfall: R=1, ATR_old=6 -> Puffer=-5 (Kollaps) 
model = Ares1Model(resources=1, atr_old=6)
assert model.Puffer == -5, "Puffer muss negativ sein"
result = model.calculate_atr()
print(f"R={model.R}, old={model.ATR_old}, Puffer={model.Puffer}, neu={result}")
assert result == 0, "ATR muss bei negativem Puffer auf 0 gesetzt werden"

# Testfall: R=5, ATR_old=2 -> Puffer=4 (Normalbetrieb) 
model2 = Ares1Model(resources=5, atr_old=2)
assert model2.Puffer == 4, "Puffer muss positiv sein"
result2 = model2.calculate_atr()
print(f"R={model2.R}, old={model2.ATR_old}, Puffer={model2.Puffer}, neu={result2}")
assert result2 == 5, "ATR muss bei positivem Puffer auf R gesetzt werden"