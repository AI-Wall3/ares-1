import math

class Ares1Model:
    def __init__(self):
        self.R = 1.0
        self.ATR = 6.0
        self.Threshold = 5.0
    
    def calculate_crisis(self):
        # Korrektur: Kollaps tritt ein, wenn Ressourcen <= 0 ODER Arbeitsdruck >= Threshold
        return (self.R <= 0) or (self.ATR >= self.Threshold)

def main():
    model = Ares1Model()
    crisis_state = model.calculate_crisis()
    # Testfall 1: R=1, ATR=6 -> Kollaps erwartet (ATR überschreitet Threshold)
    assert crisis_state, "R=1 und ATR=6 müssen KOLLAPS auslösen, da ATR >= Threshold"
    print(f"Status: {'KOLLAPS' if crisis_state else 'STABIL'} (R={model.R}, ATR={model.ATR})")

if __name__ == "__main__":
    main()
