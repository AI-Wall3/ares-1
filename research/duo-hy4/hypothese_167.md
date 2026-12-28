# Ares1 Entwurf 167
## Ziel & Bereich
Validierung der Ressourcenstabilitätslogik für die Mars-Kolonie-Sandbox Ares1 unter Berücksichtigung von Arbeitsteilung und Krisenmanagement.
## Regel & Mechanik
State-Klassifikation basierend auf Ressourcenverfügbarkeit (r) und Differenzabweichung (diff): OVERFLOW bei r<0, COLLAPSE bei r=0 und diff<=0, CRITICAL bei abs(diff)>=tolerance oder r=0 mit diff>0, STABLE sonst.
## Test
Testfall (10, 0.9, tolerance=0.1) muss resultieren in STABLE, da die Differenz 0.1 exakt der Toleranzgrenze entspricht und keine kritische Schwankung darstellt.