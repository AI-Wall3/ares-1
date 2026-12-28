# Ares1 Entwurf 77
## Ziel & Bereich
Validierung der automatischen Aufgabenpriorisierung im Warnbereich [-R, CRITICAL_THRESHOLD) ohne Krisenaktivierung.
## Regel & Mechanik
Krise tritt nur bei puffer < -R ein. Im Bereich -R <= puffer < CRITICAL_THRESHOLD wird automatisch die höchste Priorität zugewiesen.
## Test
Simuliere Puffer = -4.0 (bei R=5, CRITICAL=-10). Erwartung: is_krise=False und prioritaet_ueberschalten=True.