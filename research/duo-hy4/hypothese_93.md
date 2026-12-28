# Ares1 Entwurf 93
## Ziel & Bereich
Validierung der Krisenlogik für den Zustand 'COLLAPSE' bei negativer Auslastung (sf < -1.0) in der Mars-Kolonie-Sandbox.
## Regel & Mechanik
Formel: sf = (R + P) / 4.0
Schwellwerte:
- sf < -1.0 -> Status 'COLLAPSE', WorkLoad = 0%, Alarm 'ALARM_ROT'
- -1.0 <= sf < 0.0 -> Status 'CRITICAL', WorkLoad = 50%
- sf >= 0.0 -> Status 'NORMAL', WorkLoad = 100%
## Test
Testfall: R=6.0, P=-5.0 (Erwartung: sf=-2.5, COLLAPSE)
Verifikation in modell_92.py mit korrigierter Assertion: assert abs(sf - (-2.5)) < 1e-6