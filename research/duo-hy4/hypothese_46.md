# Ares1 Entwurf 46
## Ziel & Bereich
Validierung der thermodynamischen Stabilität in der Mars-Kolonie-Sandbox unter extremen Ressourcenbedingungen (R=1, ATR_old=6).
## Regel & Mechanik
ATR_neu = 0 if Puffer < 0 else max(0, R)
## Test
Testfall: R=1, ATR_old=6 -> Erwartung: Puffer=-5, ATR_neu=0 (Kollaps)