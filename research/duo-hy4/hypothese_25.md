# Ares1 Entwurf 25
## Ziel & Bereich
Validierung der thermodynamischen Konsistenz in der Mars-Kolonie-Sandbox (Ares1) bezüglich Ressourcen und Arbeitsteilung unter Projekt-Normen.
## Regel & Mechanik
Kollaps tritt nur bei absoluter Notwendigkeit ein: CRISIS = (R <= 0) or (ATR >= Threshold). Workload Saturation ist keine eigenständige Krisenquelle, sondern Konsequenz von ATR-Überschreitung.
## Test
simulate_ares1(10, 8, 10) muss STABIL ausgeben, da R>0 und ATR<threshold.