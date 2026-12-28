# Ares1 Entwurf 117
## Ziel & Bereich
Etablierung einer numerisch stabilen Logik für den Kollapsmechanismus in der Mars-Kolonie-Sandbox, die Rundungsfehler berücksichtigt, ohne physikalische Grenzwerte zu verfälschen.
## Regel & Mechanik
CRITICAL_LIMIT nutzt eine Toleranzformel `abs(workload - 1.0) < 1e-9` zur Erkennung des Kollapses, um falsche Auslösungen bei Float-Rundungsfehlern (z.B. 1.0 + 1e-16) zu verhindern. ALARM_ROT bleibt mit exakter Gleichheitsprüfung (`==`) verbunden, um kritische Rotationsgrenzen präzise zu definieren.
## Test
Testfall: `workload = 1.0 + 1e-16` erwartet `False` (OK), `workload = 1.0` erwartet `True` (KOLLAPSE).