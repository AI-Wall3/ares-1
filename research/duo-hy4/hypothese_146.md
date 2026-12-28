# Ares1 Entwurf 146
## Ziel & Bereich
Prüfung der Ressourcenzustände in der Mars-Kolonie-Sandbox unter Berücksichtigung von Projekt-Normen, Dynamik und Speicherintegrität.
## Regel & Mechanik
Kollaps: r <= 0 UND (available - required) < tolerance; STABLE: r > 0 UND (available - required) >= tolerance; CRITICAL: r <= 0 UND (available - required) >= tolerance; OVERFLOW: mathematischer Unterlauf.
## Test
Testfall 1: r=0.5, Diff=0.5 -> STABLE; Testfall 2: r=-1.0, Diff=-1.5 -> COLLAPSE; Testfall 3: r=-0.5, Diff=0.2 -> CRITICAL.