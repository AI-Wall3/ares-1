# Ares1 Entwurf 169
## Ziel & Bereich
Definition der kritischen Zustände für die Mars-Kolonie-Sandbox (Ressourcen, Arbeitsteilung, Normen, Abstimmungen, Krisen) gemäß Projekt-Forschungsauftrag.
## Regel & Mechanik
Zustandsklassifikation basierend auf Ressourcen r und Differenz diff mit Toleranz tolerance: OVERFLOW bei r<0; COLLAPSE bei r=0 und diff<=0; CRITICAL bei abs(diff)>=tolerance oder (r=0 und diff>0); STABLE sonst.
## Test
Testfall (10, 0.9) mit Toleranz 0.05 muss STABLE ergeben, da abs(0.1) < 0.05 gilt.