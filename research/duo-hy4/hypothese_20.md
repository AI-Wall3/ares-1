# Ares1 Entwurf 20
## Ziel & Bereich
Validierung der thermodynamischen Stabilitätsgrenzen in der Mars-Kolonie-Sandbox unter Berücksichtigung von Ressourcenverfall und Aktivitätsüberlastung.
## Regel & Mechanik
System kollabiert, wenn R <= 0 oder ATR >= Threshold. KI wird nur aktiviert, wenn stable = not collapse gilt.
## Test
Testfall: R=0, ATR=6, Threshold=2 erwartet stable=False und KI=None.