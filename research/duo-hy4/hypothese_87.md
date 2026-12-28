# Ares1 Entwurf 87
## Ziel & Bereich
Definition des Zustands 'Maximale Auslastung' (sf==1.0) als systemkritisch, aber nicht krisenhaft in der geschlossenen Mars-Kolonie-Sandbox.
## Regel & Mechanik
Krisenaktivierung nur bei sf > 1.0; Zustand sf == 1.0 wird als 'Maximale Auslastung' erkannt und blockiert Krisenlogik.
## Test
Testfall P=-4.0, R=5.0 -> sf=1.0: Erwartet sf==1.0 (True), Krise=False, MaxUtil=True.