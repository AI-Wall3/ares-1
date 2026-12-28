import math

def check_resource_state(resources, required, is_critical_param=True, tolerance=1e-9):
    # Korrektur: Exakte Werte sind STABLE, nur signifikante Abweichungen führen zu CRITICAL
    if is_critical_param and resources == required:
        return "STABLE"
    elif abs(resources - required) > 2 * tolerance:  # Nur Überschreitung des Sicherheitsbereichs ist kritisch
        return "CRITICAL"
    else:
        return "STABLE"

assert check_resource_state(100.0, 100.0, True) == "STABLE"
assert check_resource_state(100.0 + 2e-9, 100.0, True) == "CRITICAL"
print(f"Testfall exakt: {check_resource_state(100.0, 100.0, True)}, Testfall überschritten: {check_resource_state(100.0 + 2e-9, 100.0, True)}")