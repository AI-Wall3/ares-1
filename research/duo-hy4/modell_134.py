import math

def classify_state(is_critical, resource, required):
    """
    Klassifiziert Systemzustand gemäß Projekt-Norm: Nur exakte Werte lösen STABLE aus.
    Bei kritischen Parametern ist jede Abweichung CRITICAL.
    """
    if is_critical:
        # Norm: Nur exakte Werte erlauben STABLE bei kritischen Parametern
        return "STABLE" if resource == required else "CRITICAL"
    else:
        # Operative Parameter: Exakte Übereinstimmung oder Überschreitung erlaubt STABLE
        return "STABLE" if resource >= required else "CRITICAL"

def run_simulation():
    # Testfälle gemäß gegenpruefung_134.md Korrektur
    test_cases = [
        (True, 100.0, 100.0),      # Kritisch, exakt -> STABLE
        (True, 100.0 + 1e-10, 100.0), # Kritisch, ungenau -> CRITICAL
        (False, 95.0, 100.0),       # Operativ, Mangel -> CRITICAL
        (False, 105.0, 100.0),      # Operativ, Überschreitung -> STABLE
    ]
    
    results = []
    for is_crit, res, req in test_cases:
        status = classify_state(is_crit, res, req)
        results.append(status)
        assert status == "STABLE" if (is_crit and res == req) or (not is_crit and res >= req) else "CRITICAL"
    
    print(f"Ergebnisse: {results}")
    # Erwartete Ausgabe: ['STABLE', 'CRITICAL', 'CRITICAL', 'STABLE']
    assert results == ["STABLE", "CRITICAL", "CRITICAL", "STABLE"]

if __name__ == "__main__":
    run_simulation()
