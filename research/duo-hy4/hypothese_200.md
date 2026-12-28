# Ares1 Entwurf 200
## Ziel & Bereich
Validierung der Ressourcenverteilung in der geschlossenen Mars-Kolonie unter Unsicherheitsbedingungen, um Arbeitsteilung und Normen zu stabilisieren.
## Regel & Mechanik
Die effektive Toleranzgrenze wird als Summe aus expliziter Toleranz (TOLERANCE) und Unsicherheitsmarge (UNCERTAINTY) definiert: `effective_tolerance = tolerance + uncertainty`. Ein Status von CRITICAL tritt nur bei striktem Überschreiten (`diff > effective_tolerance`) ein, sonst ist der Zustand STABLE.
## Test
Testfall: Werte 10.0 und 9.598 (Differenz 0.402) gegen Toleranz 0.4 und Unsicherheit 0.01 (effektive Grenze 0.41). Erwartetes Ergebnis: STABLE, da 0.402 <= 0.41.