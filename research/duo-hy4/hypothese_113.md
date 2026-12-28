# Ares1 Entwurf 113
## Ziel & Bereich
Validierung der Ressourcennutzung in der Mars-Kolonie-Sandbox unter Berücksichtigung von Float-Rundungsfehlern.
## Regel & Mechanik
CRITICAL_LIMIT nutzt Toleranzformel `abs(sf + 2.5) < 1e-9`, ALARM_ROT nutzt strikte Vergleichung `rot == 90.0`.
## Test
Testfall: sf=-2.5+1e-16 muss CRITICAL_LIMIT True setzen, rot=90.0+1e-16 muss ALARM_ROT False setzen.