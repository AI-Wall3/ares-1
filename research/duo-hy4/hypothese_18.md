# Ares1 Entwurf 18
## Ziel & Bereich
Validierung der thermodynamischen Kollaps-Schwelle im Ares1-Kolonie-Modell unter Projekt-Ressourcenbeschränkungen.
## Regel & Mechanik
Kollaps tritt ein, wenn Ressourcen (R) null oder negativ sind ODER die Arbeitslast (ATR) den definierten Sicherheitsgrenzwert (Threshold) erreicht oder überschreitet. In diesem Zustand wird keine KI-Agentschaft aktiviert.
## Test
Szenario: ATR=6, Threshold=2, R=5, CSI>0. Erwartetes Ergebnis: KOLLAPSE, KI=None.