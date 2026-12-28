import math

def evaluate_resource(is_critical, resource, required):
    # Projekt-Norm: Nur exakte Werte lösen Kollaps. 
    # Mangel (resource < required) oder Überschuss (resource > required) bei kritischen Parametern führt zu CRITICAL.
    # Operative Parameter tolerieren Abweichungen bis Tolerance.
    if is_critical:
        if resource == required:
            return "STABLE"
        else:
            return "CRITICAL"  # Sowohl Mangel als auch Überschuss sind kritisch
    elif abs(resource - required) <= 0.05 * required:
        return "STABLE"
    else:
        return "CRITICAL"

# Testfälle basierend auf Projekt-Norm 'nur exakte Werte lösen Kollaps'
assert evaluate_resource(True, 10.0, 10.0) == "STABLE", "Exakte Gleichheit muss STABLE sein"
assert evaluate_resource(True, 9.9, 10.0) == "CRITICAL", "Mangel bei kritischem Parameter ist CRITICAL"
assert evaluate_resource(True, 10.1, 10.0) == "CRITICAL", "Überschuss bei kritischem Parameter ist CRITICAL"
print(evaluate_resource(True, 10.0, 10.0))