# Ares1 Entwurf 108
## Ziel & Bereich
Definition des kritischen Zustands in der Mars-Kolonie-Sandbox, um numerische Stabilität bei Float-Arithmetik zu gewährleisten.
## Regel & Mechanik
CRITICAL_LIMIT wird durch Toleranzprüfung `abs(sf + 2.5) < 1e-9` definiert, ALARM_ROT bleibt bei strikter Ungleichheit `sf < -2.5` aktiv.
## Test
Testfall R=0, P=-10 (sf=-2.5): CRITICAL_LIMIT muss True sein, ALARM_ROT False; Testfall R=0, P=-11 (sf=-2.75): CRITICAL_LIMIT False, ALARM_ROT True.