# Ares1 Entwurf 68
## Ziel & Bereich
Schließen des Zustandssplitters zwischen Modell und Simulation durch strikte Trennung autonomer Krisen und Kollaps in der Mars-Kolonie-Sandbox.
## Regel & Mechanik
Definiere `CRITICAL_THRESHOLD = -R` (z.B. -5.0) als Schwellwert für autonome Krisen (`puffer >= CRITICAL_THRESHOLD and puffer < 0`) im Modell, während die Simulation nur bei `puffer <= CRITICAL_THRESHOLD` reagiert.
## Test
Testfall: Setze Puffer auf -3.0; Modell soll 'KRITISCH' melden, Simulation soll 'STABIL' bleiben und keine Kollaps-Logik auslösen.