# Ares1 Entwurf 31
## Ziel & Bereich
Validierung der Krisenlogik für die Mars-Kolonie-Sandbox unter Berücksichtigung thermodynamischer Grenzen und Arbeitsdruck-Interaktionen.
## Regel & Mechanik
Kollaps tritt ein, wenn Ressourcen (R) <= 0 ODER Arbeitsdruck (ATR) den definierten Schwellenwert (Threshold) überschreitet. Positive Ressourcenwerte allein garantieren keine Stabilität bei überlasteter Arbeit.
## Test
Testfall: R=1.0, ATR=6.0, Threshold=5.0 -> Erwartete Ausgabe: KOLLAPS (da ATR >= Threshold).