# Ares1 Entwurf 29
## Ziel & Bereich
Definition der existenziellen Stabilitätsgrenzen für die geschlossene Mars-Kolonie-Sandbox Ares1 im Rahmen des Projekt-Forschungsauftrags. Fokus auf Ressourcenmanagement und Arbeitsteilung unter thermodynamischen Zwängen.
## Regel & Mechanik
Die Formel CRISIS = (R <= 0) or (ATR >= Threshold) wird strikt umgesetzt, wobei R=0 den absoluten Kollaps markiert und positive Werte wie R=1 als stabil gelten. Dies verhindert falsche Stabilitätsannahmen bei minimalen Ressourcenbeständen.
## Test
Testfall: check_crisis(1, 4, 6) muss False zurückgeben (Stabil), während check_crisis(0, 4, 6) True zurückgibt (Kollaps).