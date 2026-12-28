# Ares1 Entwurf 15
## Ziel & Bereich
Validierung der thermodynamischen Stabilität und KI-Aktivierungslogik in der Mars-Kolonie-Sandbox (Ressourcen, Arbeitsteilung, Normen).
## Regel & Mechanik
Kollaps tritt ein bei R<=0 ODER ATR>=Threshold. KI berechnet sich ausschließlich wenn CSI>0 UND kein Kollaps droht.
## Test
Szenario: R=5, ATR=6, CSI=10, Threshold=2 -> Erwartung: Collapse=True, KI=None.