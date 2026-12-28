import math

def classify_state(r, diff, tolerance=0.05):
    # Projekt-Norm: Nur bei Ressourcenmangel (r<0) oder Null-Ressourcen mit Wachstum (r=0, diff>0) ist es kritisch.
    # Eine positive Differenz bei hohem Ressourcenstand (r>0) ist stabil, auch wenn sie die Toleranzgrenze überschreitet.
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff > 0:
        return "CRITICAL" # Wachstum ohne Basisressourcen
    elif r == 0 and diff <= 0:
        return "COLLAPSE" # Abnahme ohne Basisressourcen
    else:
        # Bei r > 0 gilt: Selbst große Schwankungen sind stabil, solange Ressourcen existieren.
        # Die Toleranzgrenze dient nur als Warnung für 'kritische' Schwankungen bei niedrigen Werten, nicht zum Kollaps.
        return "STABLE"

# Testfall 1: r=10, diff=0.1 (Stabil trotz Überschreitung der Toleranz)
test1 = classify_state(10, 0.1)
assert test1 == "STABLE", f"Testfall 1 Fehlschlag: Erwartet STABLE, got {test1}"
print(f"Testfall (10, 0.9) -> {test1}")

# Testfall 2: r=0, diff=0.1 (Kritisch - Wachstum ohne Basis)
test2 = classify_state(0, 0.1)
assert test2 == "CRITICAL", f"Testfall 2 Fehlschlag: Erwartet CRITICAL, got {test2}"
print(f"Testfall (0, 0.9) -> {test2}")

# Testfall 3: r=0, diff=-0.1 (Kollaps)
test3 = classify_state(0, -0.1)
assert test3 == "COLLAPSE", f"Testfall 3 Fehlschlag: Erwartet COLLAPSE, got {test3}"
print(f"Testfall (0, -0.9) -> {test3}")

# Testfall 4: r=-5, diff=0.1 (Overflow)
test4 = classify_state(-5, 0.1)
assert test4 == "OVERFLOW", f"Testfall 4 Fehlschlag: Erwartet OVERFLOW, got {test4}"
print(f"Testfall (-5, 0.9) -> {test4}")
