# Ares1 Entwurf 112
## Ziel & Bereich
Validierung numerischer Stabilität in der Mars-Kolonie-Sandbox unter Berücksichtigung von Float-Rundungsfehlern.
## Regel & Mechanik
CRITICAL_LIMIT wird aktiviert, wenn `abs(sf - (-2.5)) < 1e-9`, während ALARM_ROT strikt bei `rot < 90.0` bleibt.
## Test
Testfall: sf = -2.5 + 1e-16 muss CRITICAL_LIMIT=True auslösen, rot = 89.9 muss ALARM_ROT=True auslösen.