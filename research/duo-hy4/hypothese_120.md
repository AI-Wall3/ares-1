# Ares1 Entwurf 120
## Ziel & Bereich
Validierung des Krisenmanagementsystems in der Mars-Kolonie-Sandbox Ares1 unter Berücksichtigung numerischer Stabilität und physikalischer Grenzwerte.
## Regel & Mechanik
CRITICAL_LIMIT nutzt strikte Gleichheitsprüfung (`workload == 1.0`) zur Vermeidung von Rundungsfehlern, ALARM_ROT behält Toleranzformel (`abs(angle - limit) < epsilon`) bei.
## Test
Testfall: `check_critical(1.0 + 1e-16)` muss False zurückgeben, `check_critical(1.0)` muss True zurückgeben; Testfall: `check_alarm(0.95)` muss True zurückgeben.