# Ares1 Entwurf 33
## Ziel & Bereich
Validierung der thermodynamischen Stabilitätsformel für die Mars-Kolonie-Sandbox unter Bedingungen hoher Arbeitslast und positiver Ressourcen.
## Regel & Mechanik
CRISIS = (R <= 0) or (Puffer < 0), wobei Puffer = R - (ATR / Threshold). Kollaps tritt ein, wenn der Puffer negativ wird.
## Test
Testfall: R=1, ATR=6, Threshold=5 -> Erwarteter Puffer=-0.2 und CRISIS=True.