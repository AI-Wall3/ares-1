import math

def classify_state(r: float, diff: float, tolerance: float = 0.1) -> str:
    # Projekt-Norm: Kollaps nur bei r=0 UND diff<0 (Verlust)
    # OVERFLOW bei r<0 (unabhängig von diff)
    # CRITICAL bei Toleranzüberschreitung (abs(diff)>=tolerance) bei r>0
    # CRITICAL auch bei r=0 mit diff!=0 (positiver oder negativer Verlust ohne Ressourcen)
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff != 0:  # Korrektur: diff muss ungleich 0 sein, nicht nur <0
        return "CRITICAL" if diff > 0 else "COLLAPSE"  # Positiver Verlust bei 0 Ressourcen ist CRITICAL
    elif abs(diff) >= tolerance and r > 0:  # Korrektur: Nur bei r>0 und Toleranzüberschreitung CRITICAL
        return "CRITICAL"
    else:
        return "STABLE"

# Testfälle: (Ressourcen, Diff)
test_cases = [(10, -0.1), (10, 0.9), (0, -0.1), (-5, 0)]
for r, d in test_cases:
    result = classify_state(r, d)
    assert isinstance(result, str), "Ergebnis muss String sein"
    print(f"State({r}, {d}) -> {result}")

# Assertions zur Validierung der Projekt-Norm
assert classify_state(10, -0.1) == "STABLE", "Testfall (10, -0.1) sollte STABLE sein: Verlust unter Toleranzgrenze"
assert classify_state(10, 0.9) == "STABLE", "Testfall (10, 0.9) sollte STABLE sein: Positiver Diff-Wert unter Toleranzgrenze"
assert classify_state(0, -0.1) == "COLLAPSE", "Testfall (0, -0.1) sollte COLLAPSE sein: r=0 und diff<0"
assert classify_state(0, 0.1) == "CRITICAL", "Testfall (0, 0.1) sollte CRITICAL sein: r=0 und diff>0"
assert classify_state(-5, 0) == "OVERFLOW", "Testfall (-5, 0) sollte OVERFLOW sein: r<0"