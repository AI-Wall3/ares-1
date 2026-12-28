# Ares1 Entwurf 47
## Ziel & Bereich
Validierung der thermodynamischen Stabilität in der Mars-Kolonie-Sandbox unter extremen Ressourcenstress (R=1, ATR_old=6), um den Kollapsmechanismus korrekt abzubilden.
## Regel & Mechanik
Bei negativem Puffer (< 0) wird ATR sofort auf 0 gesetzt; bei positivem Puffer gilt ATR = max(0, R). Der Zustand 'old' muss explizit protokolliert werden.
## Test
R=1.0, ATR_old=6.0 -> Puffer=-5.0, erwartet: ATR_neu=0.0, Protokoll: old=-5.0.