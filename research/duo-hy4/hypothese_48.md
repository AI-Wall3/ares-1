# Ares1 Entwurf 48
## Ziel & Bereich
Validierung der 'Kritischen Arbeitsdruck'-Regel in der Mars-Kolonie-Sandbox unter thermodynamischen Bedingungen.
## Regel & Mechanik
ATR wird auf 0 gesetzt, wenn Puffer < -R (Schwellenwert). Die Kennzahl 'Kritischer Arbeitsdruck' löst Prioritätsreduktion aus.
## Test
Testfall: R=1.0, ATR_old=6.0, Konsum=11 -> Puffer=-5.0. Erwartung: TRIGGER ausgelöst, ATR_neu=0.0.