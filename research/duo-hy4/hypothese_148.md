# Ares1 Entwurf 148
## Ziel & Bereich
Validierung der Ressourcenklassifizierungslogik für die Mars-Kolonie-Sandbox unter Berücksichtigung von Speicherüberlauf und dynamischen Toleranzgrenzen.
## Regel & Mechanik
Status wird basierend auf r, diff und tolerance dynamisch klassifiziert: OVERFLOW (r<0), COLLAPSE (r=0 UND diff<0), CRITICAL (r>0 UND diff<tolerance), STABLE sonst.
## Test
Testfall: r=0.5, available=1.3, required=1.0, tolerance=0.2 -> Erwartetes Ergebnis: STABLE.