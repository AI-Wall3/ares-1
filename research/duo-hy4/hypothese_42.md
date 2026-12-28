# Ares1 Entwurf 42
## Ziel & Bereich
Validierung der irreversiblen Thermodynamik in einem geschlossenen Mars-Kolonie-System (R=1, ATR=6) ohne externe Energiezufuhr. Simulation des Kollaps durch falsche Heilungsmechanismen.

## Regel & Mechanik
**Regel:** 'Kritischer Arbeitsdruck' löst sich aus, wenn Puffer < 0 wird. 
**Mechanik:** ATR wird reduziert gemäß Formel: `ATR_neu = max(0, R - (ATR * 0.5))`. Ein negativer Puffer bedeutet sofortigen Systemkollaps ohne Heilungsmöglichkeit.

## Test
1. Initialisierung mit R=1.0 und ATR_start=6.0.
2. Berechnung von `ATR_neu` und `Puffer = R - ATR_neu`.
3. Validierung: Assert, dass Puffer < 0 ist (Kollaps bestätigt).
4. Bestätigung: Keine Heilung möglich ohne externe Energie.