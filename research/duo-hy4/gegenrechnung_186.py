import math

def classify_state(r, diff, tolerance=0.001):
    # Priorität 1: Physikalische Unmöglichkeit (Ressourcen < 0) -> OVERFLOW
    if r < 0:
        return "OVERFLOW"
    # Priorität 2: Keine Änderung oder innerhalb Toleranz -> STABLE (Verhindert Division durch Null)
    elif diff == 0 or abs(diff) <= tolerance:
        return "STABLE"
    # Priorität 3: Signifikante Abweichung -> CRITICAL
    else:
        return "CRITICAL"

# Unabhängige Gegenrechnung mit kritischen Szenarien
assert classify_state(-5.0, 1.0) == "OVERFLOW", "Negativer Wert muss OVERFLOW auslösen (Priorität > Abweichung)"
assert classify_state(10.0, 0.0) == "STABLE", "Null-Differenz muss STABLE sein (Verhindert Division durch Null)"
print(f"Gegenrechnung (-5.0, 1.0): {classify_state(-5.0, 1.0)}")
print(f"Gegenrechnung (10.0, 0.0): {classify_state(10.0, 0.0)}")
assert classify_state(10.0, 0.5) == "CRITICAL", "Kleine Abweichung ohne Toleranz muss CRITICAL sein"
