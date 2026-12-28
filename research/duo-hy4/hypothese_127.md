# Ares1 Entwurf 127
## Ziel & Bereich
Validierung der Ressourcengrenzen in der Mars-Kolonie-Sandbox, um sicherzustellen, dass nur exakte Grenzwerte kritische Zustände auslösen.
## Regel & Mechanik
Die Klasse `Ares1Workload` prüft den Zustand basierend auf exakter Gleichheit mit dem kritischen Limit. Bei `workload == CRITICAL_LIMIT` wird der Zustand zu COLLAPSE gesetzt, bei Abweichung bleibt das System STABLE.