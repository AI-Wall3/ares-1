# Ares1 Entwurf 142
## Ziel & Bereich
Validierung der Klassifizierungslogik in `modell_141.py` unter Berücksichtigung von negativen Ressourcenwerten und Speicherüberlauf-Szenarien für die Mars-Kolonie-Sandbox.
## Regel & Mechanik
Regel 142 'Kritische Exaktheit': Nur Mangel (r <= 0) löst Kollaps aus; Überschuss (> required) ist STABLE und toleriert Abweichungen bis Tolerancegrenze. Speicherüberlauf bei negativen Werten muss systemkritisch geprüft werden.
## Test
Testfall: `assert s1.classify() == "CRITICAL"` für `s1 = AresState(-5, 10, tol=0.1)` und `assert s2.classify() == "STABLE"` für `s2 = AresState(10.5, 10, tol=0.1)`.