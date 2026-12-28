# Ares1 Entwurf 28
## Ziel & Bereich
Definition der thermodynamischen Stabilitätsgrenzen für eine geschlossene Mars-Kolonie-Sandbox unter Projekt-Regelungen. Das System muss Ressourcenverluste (R <= 0) und Arbeitsüberlastung (ATR >= Threshold) als sofortige Kollapsbedingungen behandeln, um die absolute Notwendigkeit bei kritischen Grenzwerten zu gewährleisten.
## Regel & Mechanik
Kollaps-Kriterium: CRISIS = (R <= 0) or (ATR >= Threshold). Das System ist nur stabil, wenn Ressourcen strikt positiv sind und Arbeitslast unter dem Schwellenwert liegt. Positive Werte wie R=1 gelten nicht als stabil, sondern als Kollaps-Risiko, da sie keine echte Existenzgrundlage bieten.
## Test
Validierung des Zustands (R=1, ATR=6) mit Threshold=5: CRISIS muss True sein, da R > 0 aber ATR >= Threshold. Der Test prüft, ob das System bei minimalen Ressourcen und hoher Arbeitslast korrekt als KOLLAPS klassifiziert, ohne falsche Stabilitätsannahmen zu treffen.