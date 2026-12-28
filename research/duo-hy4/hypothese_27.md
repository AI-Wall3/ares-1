# Ares1 Entwurf 27
## Ziel & Bereich
Formalisierung der kritischen Grenzbedingungen für Ressourcen (R) und Arbeitsteilung (ATR) in der Mars-Kolonie-Sandbox, um thermodynamische Realitätsprinzipien zu gewährleisten.

## Regel & Mechanik
Kollaps tritt ein, wenn Ressourcen exakt Null oder negativ sind OR die Arbeitsteilung den definierten Schwellenwert überschreitet. Der Zustand R=1 gilt als instabil bei hoher ATR, da er keine echte Reserven darstellt.

## Test
Testfall: (R=1, ATR=6) -> Erwartetes Ergebnis: True (Kollaps), da R > 0 aber ATR >= Threshold die Bedingung erfüllt.