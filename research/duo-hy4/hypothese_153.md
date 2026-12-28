# Ares1 Entwurf 153
## Ziel & Bereich
Prüfung der Ressourcenklassifizierung in der Mars-Kolonie-Sandbox unter Berücksichtigung der Projekt-Norm 'nur exakte Werte'.
## Regel & Mechanik
Kollaps: r=0 UND diff!=0; OVERFLOW: r<0; CRITICAL: r>0 oder (r=0 und diff==0) aber abs(diff)>=tolerance; STABLE: r>0 und abs(diff)<tolerance.
## Test
assert classify_state(0, 1) == "CRITICAL", "Testfall: r=0, diff=1 muss CRITICAL sein"
