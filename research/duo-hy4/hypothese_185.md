# Ares1 Entwurf 185
## Ziel & Bereich
Entwicklung des Zustandsklassifikators für die Ares1-Mars-Kolonie-Sandbox (Ressourcen, Arbeitsteilung, Normen, Abstimmungen, Krisen).
## Regel & Mechanik
Die Funktion `classify_state(r, diff, tolerance)` muss negative Ressourcenwerte (`r < 0`) als OVERFLOW klassifizieren, eine exakte Übereinstimmung oder Differenz unter Toleranz (`diff == 0` oder `abs(diff) < tolerance`) als STABLE und alle anderen Fälle als CRITICAL.
## Test
Testfall (10.0, 0.0) muss STABLE zurückgeben; Testfall (-5.0, 1.0) muss OVERFLOW zurückgeben.