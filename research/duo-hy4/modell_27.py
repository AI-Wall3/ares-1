import math

class Ares1Model:
    def __init__(self):
        self.R = 1.0
        self.ATR = 6.0
        self.Threshold = 5.0
        self.CRISIS = (self.R <= 0) or (self.ATR >= self.Threshold)

def run_simulation():
    model = Ares1Model()
    assert model.R > 0, "Ressourcen müssen positiv sein"
    assert model.CRISIS == True, "Kollaps bei R=1 und ATR>=Threshold ist zwingend erforderlich"
    print(f"Status: {'KOLLAPS' if model.CRISIS else 'STABIL'} | R={model.R} | ATR={model.ATR}")

if __name__ == "__main__":
    run_simulation()
