# Ares1 Entwurf 133
## Ziel & Bereich
Entwicklung der Ressourcenzuweisungslogik für Ares1, die zwischen kritischen Sicherheitsparametern und operativen Variablen unterscheidet, um sowohl Projekt-Normen als auch praktische Robustheit zu erfüllen.
## Regel & Mechanik
Kritische Parameter (z.B. Sauerstoffdruck) erfordern exakte Übereinstimmung (STABLE nur bei r==req), alle anderen Parameter tolerieren Abweichungen bis TOLERANCE (STABLE bei abs(r-req)<=TOLERANCE), Überschreitungen sind CRITICAL.
## Test
assert evaluate_state(100.0, 100.0, True) == "STABLE"
assert evaluate_state(100.0 + 1e-10, 100.0, True) == "CRITICAL"
assert evaluate_state(99.99999999, 100.0, False) == "STABLE"