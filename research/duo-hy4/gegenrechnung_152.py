import math

def classify_state(r, diff, tolerance=0.1):
    # Projekt-Norm: Nur exakte Werte erlauben STABLE bei r=0
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff != 0:
        return "CRITICAL"  # Korrektur: diff!=0 statt diff<0, da positive Abweichung kritisch ist
    elif r > 0 and abs(diff) < tolerance:
        return "STABLE"
    else:
        return "CRITICAL"

# Testfälle basierend auf Ares1-Spezifikation
assert classify_state(0, -0.5) == "CRITICAL", "Testfall 1: r=0, diff<0 muss CRITICAL sein"
assert classify_state(-1, 10) == "OVERFLOW", "Testfall 2: r<0 muss OVERFLOW sein"
print("Gegenrechnung 152 abgeschlossen.")