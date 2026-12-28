# Ares1 Entwurf 60
## Ziel & Bereich
Korrektur der Zustandssplitter-Problematik in der Mars-Kolonie-Sandbox durch strikte Definition der Krisenschwellenwerte in allen Komponenten.
## Regel & Mechanik
`is_autonome_krise = puffer < -R` und `is_kollaps = puffer <= -R`. Autonome Krisen werden nur erkannt, wenn der Ressourcenpuffer unter den Schwellenwert `-R` fällt; Kollaps tritt erst bei gleichem oder tieferem Wert ein.
## Test
Testfall: Puffer=-3.0 (R=5). Erwartung: `is_autonome_krise=False`, `is_kollaps=False`. Validierung aller drei Dateien (modell, PowerShell, Server) mit Exit-Code 0.