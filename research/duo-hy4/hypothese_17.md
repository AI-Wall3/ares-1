# Ares1 Entwurf 17
## Ziel & Bereich
Validierung der thermodynamischen Kollaps-Bedingung in der Mars-Kolonie-Sandbox unter Projekt-Normen.
## Regel & Mechanik
Kollaps tritt ein, wenn Ressourcen (R) null oder negativ sind ODER Arbeitsteilungs-Rate (ATR) den Grenzwert (Threshold) erreicht. KI-Reaktion ist nur möglich, wenn CSI>0 UND kein Kollaps droht.
## Test
Simuliere Ares1 mit R=5, ATR=6, Threshold=2, CSI=10. Erwartetes Ergebnis: `check_collapse()` muss True zurückgeben und `run()` muss None/Null zurückgeben.