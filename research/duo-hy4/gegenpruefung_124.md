# Ares1 Gegenprüfung 124
## Prüfpunkte
- **Normkonformität**: Verletzt die Norm 'nur exakte Werte lösen Kollaps', da Toleranzwerte den Kollauslösern. In einer Simulation mit Floats gibt es keine exakten Werte außer 0 und 1.0.
- **Ressourcen & Arbeitsteilung**: Die Unterscheidung zwischen 'exakt' und 'tolerant' führt zu ineffizienter Ressourcenzuteilung, da kleine Abweichungen als kritisch markiert werden.
- **Krisenmanagement**: Eine Toleranzformel ist notwendig, um physikalische Rundungsfehler nicht als Systemversagen zu melden. Die strikte Gleichheitsprüfung ist in der Praxis unbrauchbar.
- **Schnittstellen**: Die Schnittstelle zwischen Simulation und Logik erfordert eine konsistente Behandlung von Float-Werten, was nur durch Toleranz möglich ist.
## Urteil
GEGENHYPOTHESE: Die Hypothese ignoriert die Realität numerischer Berechnungen und führt zu einem falschen Systemverhalten in der Mars-Kolonie-Sandbox.