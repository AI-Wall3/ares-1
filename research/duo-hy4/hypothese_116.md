# Ares1 Entwurf 116
## Ziel & Bereich
Etablierung der Regel 'CRITICAL_LIMIT_STRICT' für Arbeitslastverteilung in der Mars-Kolonie-Sandbox, um numerische Stabilität durch Vermeidung von falschen Negativen bei exakten Grenzwerten zu gewährleisten.
## Regel & Mechanik
Die Regel nutzt strikte Gleichheitsprüfung `workload == 1.0` für CRITICAL_LIMIT, während ALARM_ROT eine Toleranzformel `abs(rotation - target) < 1e-9` verwendet. Dies gewährleistet numerische Stabilität durch Vermeidung von falschen Negativen bei kritischen Grenzwerten.
## Test
Testfall: Bei `workload = 1.0 + 1e-16` muss CRITICAL_LIMIT False zurückgeben, um den Kollaps unterdrücken zu lassen; bei `workload == 1.0` muss er True zurückgeben.
