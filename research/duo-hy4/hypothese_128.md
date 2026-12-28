# Ares1 Entwurf 128
## Ziel & Bereich
Validierung der kritischen Laststabilitätslogik für die Mars-Kolonie-Sandbox Ares1 unter Projekt-Auftrag. Sicherstellung, dass nur exakte Grenzwerte den Systemkollaps auslösen, während Abweichungen innerhalb der Toleranzgrenze die Stabilität bewahren.
## Regel & Mechanik
Die Prioritätslogik 'CriticalLoadStability' unterscheidet drei Zustände: Exakte Übereinstimmung mit dem kritischen Limit führt zu Kollaps; Abweichung über oder gleich der Toleranzgrenze führt zum operativen Zustand; alle anderen Werte bleiben stabil.
## Test
```python
assert agent.get_status(1.0) == 'COLLAPSE'
assert agent.get_status(1.0 + 1e-10) == 'STABLE'
assert agent.get_status(1.0 + 2e-9) == 'OPERATIONAL'
```
