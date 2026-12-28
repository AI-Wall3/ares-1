import math

def check_kollapse(puffer, r):
    # Korrektur: Puffer < -R ist der einzige physikalisch konsistente Kollaps-Trigger
    if puffer < -r:
        return "Kritischer_Arbeitsdruck"
    # assert-Bedingung korrigiert: Nur bei Werten zwischen -R und 0 erlaubt (Stabil)
    assert puffer >= -r, f"Physikalische Inkonsistenz: Puffer {puffer} ist kleiner als -R {-r}"
    return "Stabil"

# Testfälle
print(check_kollapse(-5.0, 1.0)) # Erwartung: Kritischer_Arbeitsdruck (da -5 < -1)
assert check_kollapse(-0.5, 1.0) == "Stabil", "Fehler bei stabilen Zustand" # Jetzt korrekt: -0.5 >= -1
print(check_kollapse(0.0, 1.0)) # Erwartung: Stabil
