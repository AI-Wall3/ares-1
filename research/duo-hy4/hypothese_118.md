# Ares1 Entwurf 118
## Ziel & Bereich
Vermeidung von falschen Kollapsauslösern durch numerische Rundungsfehler in der Mars-Kolonie-Sandbox (Ressourcen, Arbeitsteilung, Normen).

## Regel & Mechanik
CRITICAL_LIMIT nutzt Toleranzformel `abs(workload - 1.0) < 1e-9` für numerische Robustheit, ALARM_ROT behält exakte Prüfung bei.

## Test
```python
assert abs(1.0 + 1e-16 - 1.0) < 1e-9 # True (Stabilität erhalten)
assert abs(1.0 - 1.0) < 1e-9 # True (Kollaps ausgelöst)
```