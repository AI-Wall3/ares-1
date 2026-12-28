import math

# Unabhängige Berechnung: P=-4.0, R=5.0 (aus start_ares1.ps1)
R = 5.0
CRITICAL_THRESHOLD = -2.0
PUFFER = -4.0
STABILISIERUNG_VALID = False

def stabilisierungsvalidieren():
    return STABILISIERUNG_VALID

# Testfall: P=-4.0, R=5.0
P = -4.0
stability_factor = abs(P + R)

assert stability_factor == 1.0, "Stabilitätsfaktor muss exakt 1.0 sein"
assert not (stability_factor < 1.0), "Bedingung abs(puffer+R)<1.0 ist bei P=-4.0, R=5.0 mathematisch falsch"

print(f"Stabilitätsfaktor: {stability_factor}, Bedingung erfüllt: {stability_factor < 1.0}, Validierung: {stabilisierungsvalidieren()}")