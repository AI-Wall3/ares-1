import math

# Parameter für Ares1 Sandbox (Geschlossenes System)
R = 1.0 # Ressourcenverhältnis (Kritisch)
ATR = 6.0 # Arbeitsrate (Verbrauch)
Threshold = 5.0 # Kritischer Schwellenwert

# Berechnung des thermodynamischen Puffers
def berechne_puffer():
    return R - (ATR / Threshold)

# Validierung: Puffer muss positiv sein für Stabilität
assert berechne_puffer() < 0, "Thermodynamischer Kollaps ist bei R=1/ATR=6 unvermeidbar."

# Ausgabe des Ergebnisses
print(f"Puffer-Wert: {berechne_puffer():.2f} -> System kollabiert sofort ohne externe Energiezufuhr.")