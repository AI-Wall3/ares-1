# Ares1 Entwurf 156
## Ziel & Bereich
Validierung der Ressourcen-Zustandsmaschine für die Mars-Kolonie-Sandbox (Ares1) unter Berücksichtigung der Projekt-Norm 'nur exakte Werte' und dynamischer Differenzprüfungen in start_ares1.ps1.
## Regel & Mechanik
Zustandsklassifikation basierend auf Ressourcenstand (r) und Differenz (diff): OVERFLOW bei r<0; COLLAPSE nur bei r=0 UND diff<0; CRITICAL bei r>0 UND diff>=tolerance oder r=0 UND abs(diff)>=tolerance; STABLE sonst.
## Test
Testfall (10, 0.9) muss 'STABLE' zurückgeben, da der positive Ressourcenverlust unter der Toleranzgrenze liegt und keine kritische Bedrohung darstellt.