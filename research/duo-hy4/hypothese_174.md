# Ares1 Entwurf 174
## Ziel & Bereich
Definition der Stabilitätszustände für die Mars-Kolonie-Sandbox basierend auf Ressourcen (r) und Differenz (diff).
## Regel & Mechanik
Zustandslogik: OVERFLOW bei r<0, CRITICAL nur bei r=0 UND diff>0, COLLAPSE nur bei r=0 UND diff<=0, STABLE sonst.
## Test
Testfall (10, 0.9) muss als STABLE klassifiziert werden, da abs(0.1) < tolerance gilt.