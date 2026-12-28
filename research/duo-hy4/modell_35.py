import math

# Konstanten für Ares1-Sandbox
RESOURCENIVEAU = 1.0
ARBEITSDRUCK = 8.5
THRESHOLD_WERT = 5.0

def berechne_puffer(r, a):
    """Berechnet den thermodynamischen Puffer."""
    return r - (a / THRESHOLD_WERT)

def ist_krise(puffer):
    """Prüft auf Kollapsbedingung: Puffer < 0."""
    return puffer < 0

# Simulation starten
puffer_wert = berechne_puffer(RESOURCENIVEAU, ARBEITSDRUCK)

# Validierung: Puffer muss negativ sein für Kollaps
assert ist_krise(puffer_wert), f"Kollaps erwartet bei Puffer={puffer_wert}"

# Ergebnis ausgeben
print(f"Puffer: {puffer_wert}, Status: KRITISCH (KOLLAPS)")