import math

def classify_state_v2(is_critical, resource, required):
    """
    Korrigierte Logik gemäß Projekt-Norm: Nur exakte Werte lösen STABLE aus.
    Bei kritischen Parametern ist jede Abweichung CRITICAL.
    Bei nicht-kritischen Parametern ist auch jede Abweichung CRITICAL (keine Toleranz).
    """
    # Norm: Nur exakte Werte erlauben STABLE, unabhängig vom Parameter-Typ
    if resource == required:
        return "STABLE"
    else:
        return "CRITICAL"

def run_simulation():
    # Testfälle gemäß korrigierter Projekt-Norm
    test_cases = [
        (True, 100.0, 100.0),      # Kritisch, exakt -> STABLE
        (True, 100.0 + 1e-10, 100.0), # Kritisch, ungenau -> CRITICAL
        (False, 95.0, 100.0),       # Operativ, Mangel -> CRITICAL
        (False, 105.0, 100.0),      # Operativ, Überschreitung -> CRITICAL
    ]
    
    results = []
    for is_crit, res, req in test_cases:
        status = classify_state_v2(is_crit, res, req)
        results.append(status)
        # Assert: Nur exakte Werte sind STABLE
        assert status == "STABLE" if res == req else "CRITICAL"
    
    print(f"Ergebnisse: {results}")
    # Erwartete Ausgabe: ['STABLE', 'CRITICAL', 'CRITICAL', 'CRITICAL']
    assert results == ["STABLE", "CRITICAL", "CRITICAL", "CRITICAL"]

if __name__ == "__main__":
    run_simulation()
