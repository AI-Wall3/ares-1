# Ares1 Entwurf 59
## Ziel & Bereich
Eliminierung des Zustandssplitters zwischen Modell und Server/PowerShell-Logik durch einheitliche Definition von autonomen Krisen in der Mars-Kolonie-Sandbox.
## Regel & Mechanik
`AUTONOME_KRISE` wird für `puffer >= -R and puffer < 0` definiert, `KOLLAPS` für `puffer <= -R`. Diese Logik muss in `start_ares1.ps1`, `duo_server.py` und `ares1_labor_hy4.html` konsistent angewendet werden.
## Test
Testfall: Puffer = -3.0 (bei R=5) -> Erwartung: `autonome_krise=True`, `kollaps=False`.