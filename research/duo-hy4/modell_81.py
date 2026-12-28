import math

# Konstanten aus start_ares1.ps1 und duo_server.py
R = 5.0
CRITICAL_THRESHOLD = -2.0
PUFFER = -4.0
STABILISIERUNG_VALID = False

def stabilisierungsvalidieren():
    return STABILISIERUNG_VALID

# Testfall: P=-4.0, R=5.0
P = -4.0
stability_factor = abs(P + R)

assert stability_factor < 1.0, "Stabilitätsfaktor muss strikt unter 1.0 sein für Prioritätsüberschaltung"
assert stabilisierungsvalidieren(), "Stabilisierung muss explizit validiert sein"

print(f"Stabilitätsfaktor: {stability_factor}, Validierung: {stabilisierungsvalidieren()}, Überschaltung: FALSCH")