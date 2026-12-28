# Ares1 Entwurf 62
## Ziel & Bereich
Eliminierung des Zustandssplitters bei der Erkennung autonomer Krisen in der Mars-Kolonie-Sandbox, um die physikalische Realität kritischer Ressourcenabfälle zu widerspiegeln.
## Regel & Mechanik
Autonome Krise wird aktiviert, wenn der Ressourcenpuffer im kritischen Intervall [-R, 0) liegt (also puffer >= -R und puffer < 0). Kollaps tritt nur bei puffer < -R ein. Diese Logik muss in start_ares1.ps1, duo_server.py und ares1_labor_hy4.html konsistent implementiert werden.
## Test
Testfall: Puffer = -3.0, R = 5.0. Erwartung: is_autonome_krise = True, is_kollaps = False. Der Test validiert, dass ein Wert von -3.0 (60% unter Reserve) als autonome Krise erkannt wird, ohne Kollaps zu melden.