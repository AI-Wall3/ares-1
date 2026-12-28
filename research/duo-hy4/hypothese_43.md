# Ares1 Entwurf 43
## Ziel & Bereich
Validierung der thermodynamischen Grenze in einem geschlossenen Mars-Kolonie-System ohne externe Energiezufuhr. Ziel ist die Verhinderung des Kollapses durch präzise Arbeitsdruck-Regulierung, nicht deren Heilung.

## Regel & Mechanik
**Kritischer Arbeitsdruck (ATR_Critical):** ATR wird auf den aktuellen Ressourcenwert R gesetzt, um den Puffer exakt bei 0 zu halten. Jede weitere Aktivität ohne externe Energie führt zu einem negativen Puffer und sofortigem Systemkollaps.
**Kollaps-Schwellenwert:** Wenn der berechnete Puffer < 0 wird, aktiviert sich die Notfalloops-Logik in duo_server.py, die alle nicht-kritischen Prozesse blockiert und ATR auf 0 setzt.

## Test
Simuliere R=1.0 und ATR=6.0. Die Logik muss ATR auf 1.0 reduzieren, was einen Puffer von 0.0 ergibt (System stabil). Eine weitere Simulation mit ATR=2.0 muss den Kollaps validieren, da der Puffer negativ wird.
