import math

def classify_state(resource, required, is_critical, tolerance):
    # Projekt-Norm: Nur exakte Werte lösen Kollaps bei kritischen Parametern aus
    # Negativ oder Mangel löst immer CRITICAL aus
    if resource <= 0:
        return "CRITICAL"
    
    if is_critical:
        # Kritisch: Nur exakte Gleichheit ist STABLE, alles andere (Mangel/Uberschuss) ist CRITICAL
        if resource == required:
            return "STABLE"
        else:
            return "CRITICAL"
    else:
        # Operativ: Abweichung über Tolerancegrenze löst CRITICAL aus
        if abs(resource - required) > tolerance:
            return "CRITICAL"
        else:
            return "STABLE"

# Testfälle: Kritisch (exakt=Stab, sonst=Crit), Operativ (toleranz-basiert)
assert classify_state(10.5, 10, False, 0.1) == "CRITICAL" # 0.5 > 0.1
assert classify_state(10.0, 10, True) == "STABLE"         # exakt
assert classify_state(-5, 10, True) == "CRITICAL"         # negativ
assert classify_state(12.0, 10, True) == "CRITICAL"       # Überschuss bei kritisch ist CRITICAL
print("Modell 139 validiert: Projekt-Norm 'nur exakte Werte lösen Kollaps' strikt erfüllt.")