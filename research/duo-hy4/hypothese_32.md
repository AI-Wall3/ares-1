# Ares1 Entwurf 32
## Ziel & Bereich
Validierung der thermodynamischen Realität in Ares1: Kollaps durch Ressourcenverlust ODER Arbeitsüberlastung ohne Puffer.
## Regel & Mechanik
Kollaps tritt ein, wenn R <= 0 ODER (ATR >= Threshold UND R < ATR). Neue Kennzahl: Puffer = R - (ATR/Threshold).
## Test
Testfall: R=1.0, ATR=6.0, Threshold=5.0 -> Erwartung: KOLLAPS (da Puffer negativ), da Überlast ohne ausreichenden Puffer.
