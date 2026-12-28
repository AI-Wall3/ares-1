# Ares1 Entwurf 44
## Ziel & Bereich
Validierung der thermodynamischen Kollaps-Logik in der Mars-Kolonie-Sandbox unter Parametern R=1 und ATR_old=6.
## Regel & Mechanik
Wenn Puffer < 0, dann ATR_neu = 0. Sonst ATR_neu = max(0, R). Dies verhindert fiktive Heilungsmöglichkeiten.
## Test
Simulieren Sie den Fall R=1, ATR_old=6 -> Puffer=-5 -> ATR_neu=0 und prüfen Sie die korrekte Ausgabe ohne falsche Stabilisierung.