import math

def classify_state(is_critical, resources, required, tolerance=1e-6):
    if is_critical and abs(resources - required) > tolerance:
        return "CRITICAL"
    elif resources == required:
        return "STABLE"
    else:
        return "STABLE"

# Testfälle: Exakte Übereinstimmung, Toleranzbereich, Überschreitung
assert classify_state(True, 100.0, 100.0, tolerance=1e-6) == "STABLE", "Exakte Werte müssen STABLE sein"
assert classify_state(True, 100.0 + 1e-5, 100.0, tolerance=1e-6) == "CRITICAL", "Überschreitung muss CRITICAL sein"
print("Teste modell_133.py: Exaktheit bei kritischen Parametern mit Toleranz.")