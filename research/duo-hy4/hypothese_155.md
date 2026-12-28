# Ares1 Entwurf 155
## Ziel & Bereich
Definition der kritischen Zustände für die Mars-Kolonie-Sandbox basierend auf Ressourcenverfügbarkeit (r) und Differenz zu Sollwert (diff). Integration in ares1_labor_hy4.html, start_ares1.ps1 und duo_server.py.
## Regel & Mechanik
Kollaps: r=0 UND diff<0. OVERFLOW: r<0. CRITICAL: r>0 oder (r=0 und abs(diff)>=tolerance). STABLE: sonst.
## Test
Testfall r=-1, diff=5 muss als OVERFLOW klassifiziert werden.