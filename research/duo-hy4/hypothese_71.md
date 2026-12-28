# Ares1 Entwurf 71
## Ziel & Bereich
Schließen des tödlichen Zustandssplitters zwischen der Erkennung autonomer Krisen und der Reaktion der Simulationsschnittstelle in der Mars-Kolonie-Sandbox. Die Logik muss sicherstellen, dass Ressourcenwerte, die physikalisch kritisch sind (oberhalb des absoluten Minimums -R), korrekt als autonome Krisen identifiziert werden.

## Regel & Mechanik
Definition der 'Kritische_Ressourcen_Schwellwert'-Regel zur Erkennung autonomer Krisen:
- Bedingung: `is_autonome_krise = puffer >= CRITICAL_THRESHOLD and puffer < 0`
- Kennzahl: `CRITICAL_THRESHOLD = -5.0` (untere Grenze für autonome Krise)
- Grenzwert: `-R = -5.0` (absolutes Minimum, unter dem keine Ressourcen mehr existieren)
- Logik: Eine autonome Krise liegt vor, wenn der Puffer negativ ist UND den kritischen Schwellwert von -5.0 oder besser erreicht hat.

## Test
Testfall: Puffer = -3.0 (CRITICAL=-5.0, R=5.0)
Erwartung: `is_autonome_krise` muss `True` sein, da -3.0 >= -5.0 und -3.0 < 0.
Berechnung: `-3.0 >= -5.0` (Wahr) AND `-3.0 < 0` (Wahr) -> `True`
Ergebnis: Testfall validiert die Korrektur der vorherigen Logik.