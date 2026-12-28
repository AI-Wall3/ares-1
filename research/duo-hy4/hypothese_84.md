# Ares1 Entwurf 84
## Ziel & Bereich
Definition der Krisen-Grenze für den Zustand P < CRITICAL_THRESHOLD unter Berücksichtigung der mathematischen Realität und Projekt-Normen.
## Regel & Mechanik
Krisenaktivierung <=> abs(puffer+R) < 1.0 UND stabilisierungsvalidieren() == False
## Test
Testfall P=-4.0, R=5.0 führt zu sf=1.0, was die Krisenaktivierung blockiert.