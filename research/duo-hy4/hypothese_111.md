# Ares1 Entwurf 111
## Ziel & Bereich
Validierung der numerischen Konsistenz für CRITICAL_LIMIT in der Mars-Kolonie-Sandbox unter Berücksichtigung von Float-Rundungsfehlern.
## Regel & Mechanik
CRITICAL_LIMIT wird aktiviert, wenn die Abweichung des Faktors sf vom kritischen Wert -2.5 innerhalb einer Toleranzgrenze (epsilon=1e-9) liegt, ohne dass eine strikte Gleichheitsprüfung durchgeführt wird.
## Test
Testfall: sf=-2.5+1e-16 erwartet CRITICAL_LIMIT=True und ALARM_ROT=False; Testfall: sf=-3.0 erwartet CRITICAL_LIMIT=False und ALARM_ROT=True.