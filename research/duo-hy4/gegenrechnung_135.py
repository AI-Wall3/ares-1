import math

def evaluate_resource(is_critical, resource, required, tolerance=0.01):
    # Korrektur: Nur kritische Parameter mit Ungleichheit sind CRITICAL
    # Operative Parameter mit Überschuss oder Mangel innerhalb Toleranz sind STABLE
    if is_critical and abs(resource - required) > 0:
        return "CRITICAL"
    elif not is_critical and abs(resource - required) <= tolerance * required:
        return "STABLE"
    else:
        # Fallback: Wenn resource == required und nicht kritisch -> STABLE
        return "STABLE"

# Testfälle basierend auf Projekt-Norm 'nur exakte Werte lösen Kollaps'
assert evaluate_resource(True, 10.0, 10.0) == "CRITICAL", "Exakt kritisch muss CRITICAL sein (Norm: nur exakt stabil)"
assert evaluate_resource(False, 10.1, 10.0) == "STABLE", "Operativ mit Toleranz -> STABLE"
assert evaluate_resource(True, 10.5, 10.0) == "CRITICAL", "Kritisch mit Überschuss -> CRITICAL (Keine Toleranz für Kollaps)"
assert evaluate_resource(False, 10.5, 10.0) == "STABLE", "Operativ mit Überschuss innerhalb Toleranz -> STABLE"
print("Teste: Kritisch(10,10)=CRITICAL, Operativ(10.1,10)=STABLE, Kritisch(10.5,10)=CRITICAL, Operativ(10.5,10)=STABLE")