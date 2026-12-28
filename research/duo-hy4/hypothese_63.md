# Ares1 Entwurf 63
## Ziel & Bereich
Eliminierung des Zustandssplitters zwischen autonomer Krise und Kollaps durch präzise Definition kritischer Pufferbereiche in der Mars-Kolonie-Sandbox.
## Regel & Mechanik
`is_autonome_krise = -R <= puffer < 0` und `is_kollaps = puffer <= -R`, wobei die Server-Logik in duo_server.py und start_ares1.ps1 diese Schwellenwerte dynamisch an den aktuellen Ressourcenstand anpasst.
## Test
Testfall: Puffer=-3.0 (R=5) muss als AUTONOME_KRISE erkannt werden, ohne Kollaps auszulösen; Validierung in modell_63.py und gegenpruefung_63.md.