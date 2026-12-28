# Ares1 Entwurf 26
## Ziel & Bereich
Definition des autonomen Arbeitsablaufs für die Mars-Kolonie-Sandbox unter Berücksichtigung thermodynamischer Grenzen und Ressourcenpriorität.
## Regel & Mechanik
Die Kollaps-Bedingung wird strikt als CRISIS = (R <= 0) or (ATR >= Threshold) definiert, wobei R die verfügbaren Ressourcen und ATR den aktuellen Arbeitsteilungs-Ressourcenverbrauch darstellt.
## Test
Validierungsszenario: Bei R=10 und ATR=8 muss Status=STABIL sein; bei R=0 oder ATR>=Threshold muss Status=KRITISCH sein.