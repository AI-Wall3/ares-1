# Ares1 Entwurf 45
## Ziel & Bereich
Validierung der thermodynamischen Stabilität in der geschlossenen Mars-Kolonie-Sandbox Ares1 unter Bedingungen von Ressourcenknappheit und Arbeitsdruck.
## Regel & Mechanik
Formel: `ATR_neu = max(0, R) if Puffer >= 0 else 0` mit Definition `Puffer = R - ATR_old`. Der 'Kritische Arbeitsdruck' löst sich aus, wenn `Puffer < 0`, was zu sofortiger Prioritätsreduktion (ATR=0) führt.
## Test
Simulieren Sie bei R=1 und ATR_old=6 den Zustand Puffer=-5. Die Logik muss ATR_neu auf 0 setzen und den Kollaps unvermeidbar machen, ohne falsche Heilungsmöglichkeiten vorzutäuschen.