# Ares1 Entwurf 51
## Ziel & Bereich
Validierung der thermodynamischen Stabilität in der Mars-Kolonie-Sandbox unter Berücksichtigung autonomer Krisenreaktionen und externer Schocks.
## Regel & Mechanik
Trigger 'Kritischer_Arbeitsdruck' wird aktiviert, wenn Puffer < -R UND is_external_shock == False. Der Assert prüft dann Puffer >= -R (Stabilität), was bei Puffer=-5 und R=1 fehlschlägt.
## Test
Simuliere Puffer=-5, R=1, Schock=False. Erwartung: Trigger='Kritischer_Arbeitsdruck', KollapsStatus=True. Assert muss nicht fallen, da der Zustand kritisch ist.
