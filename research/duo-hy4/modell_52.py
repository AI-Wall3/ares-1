import math

def check_kollapse(puffer, r):
    if puffer < 0:
        return "Kritischer_Arbeitsdruck"
    assert puffer >= -r, f"Physikalische Inkonsistenz: Puffer {puffer} ist kleiner als -R {-r}"
    return "Stabil"

# Testfälle
print(check_kollapse(-5.0, 1.0)) # Erwartung: Kritischer_Arbeitsdruck
assert check_kollapse(-0.5, 1.0) == "Stabil", "Fehler bei stabilen Zustand"
print(check_kollapse(0.0, 1.0)) # Erwartung: Stabil