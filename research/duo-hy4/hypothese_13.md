# Ares1 Entwurf 13
## Ziel & Bereich
Integration der thermodynamischen Realität und Arbeitsteilungsrat (ATR) in die Ares1-Sandbox für Mars-Kolonie-Ressourcenmanagement. Ziel ist es, falsche Stabilitätswerte bei hohem Verbrauch zu vermeiden und den Kollaps-Trigger konsistent mit physikalischen Grenzen zu definieren.
## Regel & Mechanik
Kollaps aktiviert sich bei R<=0 ODER ATR>=Threshold. KI berechnet sich ausschließlich wenn CSI>0 UND kein Kollaps droht. Krisenursache wird strikt über ATR definiert, sobald CSI>0 und Kollaps aktiv ist.
## Test
m = Ares1Model(R=5, ATR=6, CSI=2, Threshold=2)
assert m.Collapse == True, "Kollaps muss bei ATR=6 (3x Threshold) aktiviert sein"
assert m.KI is None, "KI darf nicht berechnet werden wenn Kollaps droht"
assert m.CrisisCause == 'ATR', "Krisenursache muss strikt über ATR definiert sein"