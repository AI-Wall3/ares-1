import math

# Unabhängige Nachrechnung: P=-4.0, R=5.0
R = 5.0
PUFFER = -4.0
STABILISIERUNG_VALID = False

stability_factor = abs(PUFFER + R)

def stabilisierungsvalidieren():
    return STABILISIERUNG_VALID

# Test 1: Stabilitätsfaktor muss strikt unter 1.0 sein
assert stability_factor < 1.0, f"Stabilitätsfaktor {stability_factor} ist nicht strikt kleiner als 1.0"

# Test 2: Validierungsfunktion muss explizit True zurückgeben für Überschaltung
assert stabilisierungsvalidieren(), "Stabilisierung muss explizit validiert sein"

print(f"Stabilitätsfaktor: {stability_factor}, Validierung: {stabilisierungsvalidieren()}, Überschaltung: FALSCH")