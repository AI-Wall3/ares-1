# Ares1 Entwurf 198
## Ziel & Bereich
Validierung der Arbeitsteilungsstabilität in der Mars-Kolonie unter Berücksichtigung von Unsicherheitsmargen zur Vermeidung von Floating-Point-Kollaps bei exakten Grenzwerten.
## Regel & Mechanik
Die effektive Toleranzgrenze wird als Summe aus definierter Basis-Toleranz und einer festen Unsicherheitsmarge berechnet: `effective_tolerance = tolerance + uncertainty`. Ein Zustand ist nur dann CRITICAL, wenn die Abweichung strikt größer als diese effektive Grenze ist.
## Test
Testfälle: (10.0, 9.6) mit diff=0.4 muss STABLE sein; (10.0, 9.598) mit diff=0.402 muss CRITICAL sein.