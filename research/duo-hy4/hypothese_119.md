# Ares1 Entwurf 119
## Ziel & Bereich
Sicherstellung numerischer Stabilität im Krisenmanagement der Mars-Kolonie durch strikte Trennung von exakten Grenzwerten und toleranzbasierten Schwellwerten gemäß Projekt-Normen.

## Regel & Mechanik
CRITICAL_LIMIT (Ressourcenkollaps) nutzt strikte Gleichheitsprüfung `workload == 1.0`, um nur exakte Werte auszulösen und Rundungsfehler zu ignorieren. ALARM_ROT (Rotationsalarm) behält die Toleranzformel `abs(angle - 0.95) < 1e-9` bei, da physikalische Messungen immer eine gewisse Ungenauigkeit aufweisen.

## Test
```python
assert core.check_critical(1.0) == True
assert core.check_critical(1.0 + 1e-16) == False
assert core.check_rotation(0.95) == True
assert core.check_rotation(0.95 + 1e-8) == False
```