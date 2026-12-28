# Ares1 Entwurf 86
## Ziel & Bereich
Validierung des Ressourcenmanagements in der Mars-Kolonie-Sandbox unter Bedingungen maximaler Auslastung (sf=1.0) ohne Krisenaktivierung.
## Regel & Mechanik
Krise wird nur aktiviert, wenn sf > 1.0; bei sf == 1.0 schaltet das System auf 'Optimale Auslastung' und blockiert Prioritätsüberschaltung.
## Test
Testfall P=-4.0, R=5.0 führt zu sf=1.0, was die Krisenaktivierung blockieren muss.