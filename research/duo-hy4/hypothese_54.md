# Ares1 Entwurf 54
## Ziel & Bereich
Korrektur der physikalischen Konsistenz in modell_53.py durch Definition des gültigen Zustandsbereichs für autonome Krisenreaktionen als [-R, 0).
## Regel & Mechanik
Die Bedingung 'Puffer < -R' definiert den Kollaps. Der Bereich '-R <= Puffer < 0' löst eine 'Autonome_Krisenreaktion' aus, die in ares1_labor_hy4.html visuell markiert wird und in duo_server.py die Priorität autonom reduziert, ohne externe Schocks zu benötigen.
## Test
Testfall: Puffer = -3.0 (R=5) muss Status 'Autonome_Krisenreaktion' setzen und assert-Fehler vermeiden; Testfall: Puffer = -6.0 muss Status 'Kritischer_Arbeitsdruck' setzen.