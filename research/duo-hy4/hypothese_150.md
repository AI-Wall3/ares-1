# Ares1 Entwurf 150
## Ziel & Bereich
Validierung der Ressourcenklassifikation in der Mars-Kolonie-Sandbox unter Berücksichtigung von Speicherüberlauf und exakten Nullgrenzen.
## Regel & Mechanik
Kollaps tritt nur bei r=0 UND diff<0 auf, OVERFLOW nur bei r<0 (unabhängig von diff), CRITICAL nur bei r>0 mit diff<tolerance, STABLE sonst.
## Test
assert classify_status(-1, 0.5, 0.2) == "OVERFLOW"