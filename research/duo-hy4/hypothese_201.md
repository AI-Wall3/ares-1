# Ares1 Entwurf 201
## Ziel & Bereich
Validierung der Ressourcenzuteilung in der Mars-Kolonie unter Unsicherheit und Arbeitsteilung. Die Formel muss Floating-Point-Risiken minimieren und Krisen bei Grenzwerten verhindern.
## Regel & Mechanik
Die effektive Toleranzgrenze wird durch die Summe aus expliziter Toleranz und einer Unsicherheitsmarge definiert, wobei die Unsicherheit mit einem Sicherheitsfaktor von 1.5 gewichtet wird (effective_tolerance = tolerance + (uncertainty * safety_factor)). Der Status wird als CRITICAL nur ausgelöst, wenn die Differenz strikt größer als diese effektive Toleranzgrenze ist.
## Test
Szenario A: Wert 9.6 vs Ziel 10.0 (Differenz 0.4) mit eff_tol=0.55 muss STABLE sein. Szenario B: Wert 9.44 vs Ziel 10.0 (Differenz 0.56) mit eff_tol=0.55 muss CRITICAL sein.