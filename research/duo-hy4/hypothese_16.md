# Ares1 Entwurf 16
## Ziel & Bereich
Validierung der thermodynamischen Stabilität in der Mars-Kolonie-Sandbox unter Bedingungen von Ressourcenleerstand oder Arbeitsteilungsrat-Überschreitung. Integration in ares1_labor_hy4.html, start_ares1.ps1 und duo_server.py.
## Regel & Mechanik
Kollaps aktiviert sich strikt bei `R <= 0` ODER `ATR >= Threshold`. KI wird berechnet nur wenn `CSI > 0` UND `Collapse == False`. Bei Kollaps ist `KI = None`. Keine Skalierungsfaktoren für Schwellenwerte.
## Test
Testfall: R=1, ATR=6, Threshold=2, CSI=5. Erwartete Ausgabe: Collapse=True, KI=None.