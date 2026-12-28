import math

def evaluate_state(resource, required, is_critical):
    # Korrigierte Regel: Nur exakte Übereinstimmung ist STABLE bei kritischen Parametern
    # Alle anderen Abweichungen (auch ungenau) sind CRITICAL, um die Norm 'nur exakte Werte lösen Kollaps' zu erfüllen
    if resource == required:
        return "STABLE"
    elif is_critical:
        return "CRITICAL"
    else:
        return "STABLE"

assert evaluate_state(100.0, 100.0, True) == "STABLE"
assert evaluate_state(100.0 + 1e-10, 100.0, True) == "CRITICAL"
print("Testfall exakt: STABLE")
print("Testfall ungenau: CRITICAL")