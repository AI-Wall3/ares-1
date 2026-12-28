import math

def classify_state(is_critical, resources, required, tolerance=1e-6):
    # Korrigierte Logik: Nur exakte Werte (innerhalb von Toleranz) sind STABLE
    # Alles andere (Überschreitung oder ungenaue Abweichung) ist CRITICAL bei kritischen Parametern
    if is_critical:
        diff = abs(resources - required)
        if diff > tolerance:
            return "CRITICAL"
        elif diff <= tolerance:
            return "STABLE"  # Exakte Werte (bzw. im Toleranzbereich) sind stabil
        else:
            return "CRITICAL"  # Überschreitung ist kritisch
    else:
        # Bei nicht-kritischen Parametern: Nur exakte Werte sind STABLE, alles andere CRITICAL
        if resources == required:
            return "STABLE"
        else:
            return "CRITICAL"

# Testfälle: Exaktheit bei kritischen Parametern mit Toleranz
assert classify_state(True, 100.0, 100.0, tolerance=1e-6) == "STABLE", "Exakte Werte müssen STABLE sein"
assert classify_state(True, 100.0 + 1e-5, 100.0, tolerance=1e-6) == "CRITICAL", "Überschreitung muss CRITICAL sein"
assert classify_state(True, 100.0 + 1e-7, 100.0, tolerance=1e-6) == "STABLE", "Innerhalb Toleranzbereichs muss STABLE sein"
print("Teste gegenrechnung_133.py: Exaktheit bei kritischen Parametern mit Toleranz.")