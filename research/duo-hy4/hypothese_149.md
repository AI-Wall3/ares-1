# Ares1 Entwurf 149
## Ziel & Bereich
Validierung der Ressourcenzustände in der Mars-Kolonie-Sandbox unter Berücksichtigung von Speicherüberlauf und exakten Nullgrenzen gemäß Projekt-Normen.
## Regel & Mechanik
Kollaps: r=0 UND diff<0; OVERFLOW: r<0 (unabhängig); CRITICAL: r>0 UND diff<tolerance; STABLE: sonst.
## Test
assert classify_status(-1, -0.5, 0.2) == "OVERFLOW", "Negative Ressourcen sind immer OVERFLOW"