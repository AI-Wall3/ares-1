# Ares1 Entwurf 12
## Ziel & Bereich
Integration der thermodynamischen Realität in die Ares1-Sandbox (Mars-Kolonie: Ressourcen, Arbeitsteilung, Normen, Abstimmungen, Krisen). Korrektur von Modellfehlern in modell_9.py bis modell_11.py basierend auf Projekt-Forschungsauftrag.

## Regel & Mechanik
Kollaps-Trigger: `R <= 0` ODER `(R > 0 UND ATR >= Threshold)`
KI-Berechnung: Nur erlaubt wenn `CSI > 0` UND `NOT(Kollaps)` -> Wert = `CSI * ATR`
Krisenursache: Nur definiert als `'ATR'` wenn `CSI > 0` UND `Kollaps == True`, sonst `None`

## Test
Szenario 1: R=5, ATR=4, CSI=2, Threshold=3 -> Kollaps=True, KI=None (da ATR>=Threshold)
Szenario 2: R=5, ATR=2, CSI=3, Threshold=3 -> Kollaps=False, KI=6 (CSI*ATR)