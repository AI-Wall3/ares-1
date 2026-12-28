# Ares1 Entwurf 166
## Ziel & Bereich
Definition der kritischen Systemzustände für die Mars-Kolonie-Sandbox (Ressourcen, Arbeitsteilung, Normen, Abstimmungen, Krisen) basierend auf Projekt-Normen.
## Regel & Mechanik
Kollaps nur bei r=0 UND diff<=0; OVERFLOW bei r<0; CRITICAL bei abs(diff)>=tolerance oder (r=0 und diff>0); STABLE sonst.
## Test
assert classify_state(10, 0.9) == "STABLE