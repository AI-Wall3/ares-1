# Ares1 Entwurf 11
## Ziel & Bereich
Integration der thermodynamischen Realität und Arbeitsteilungsrate (ATR) in die Ares1-Sandbox für Mars-Kolonie, um Kollapsrisiken bei Ressourcenabfall zu erkennen.
## Regel & Mechanik
Kollaps tritt ein, wenn R<=0 ODER (R>0 UND ATR > Threshold * 1.5). KI berechnet sich nur wenn CSI>0 UND kein Kollaps droht, sonst None. Krisenursache ist 'Hoher Verbrauch' bei CSI>0.
## Test
Testfall: R=5, ATR=6, CSI=2, Threshold=3 -> Erwartung: Kollaps=True, KI=None.