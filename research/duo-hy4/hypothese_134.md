# Ares1 Entwurf 134
## Ziel & Bereich
Entwicklung der Ressourcenklassifizierungslogik für die geschlossene Mars-Kolonie-Sandbox Ares1 unter Berücksichtigung von Projekt-Normen und numerischer Robustheit.

## Regel & Mechanik
Korrektur der Logik in `modell_134.py`: Nur exakte Werte (innerhalb eines definierten Toleranzbereichs) sind STABLE, alles andere (Überschreitung oder ungenaue Abweichung) ist CRITICAL bei kritischen Parametern. Bei nicht-kritischen Parametern gilt strikte Gleichheit.

## Test
Testfall: `classify_state(True, 100.0 + 1e-7, 100.0, tolerance=1e-6)` muss "STABLE" zurückgeben, da die Abweichung innerhalb des Toleranzbereichs liegt.