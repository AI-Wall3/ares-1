# Ares1 Entwurf 209
## Ziel & Bereich
Validierung der 'Krisen-Schwellenkennzahl' (CRISIS_THRESHOLD) in der Mars-Kolonie-Sandbox unter Berücksichtigung von Ressourcenvarianz, Arbeitsteilung und kollektiver Entscheidungsfindung.
## Regel & Mechanik
Die effektive Toleranzgrenze berechnet sich als Summe aus Basis-Toleranz, Unsicherheit, Sicherheitsfaktor, Ressourcenvarianz (gewichtet mit Verhandlungsverzögerung) und Rauschen. Der Zustand CRITICAL wird nur dann aktiviert, wenn die Differenz den Schwellenwert überschreitet UND ein Simulated_Crash vorliegt UND keine kollektive Entscheidung getroffen wurde.
## Test
Prüfen Sie in gegenrechnung_209.py, ob bei diff=0.8, simulated_crash=True und collective_decision_made=False der Zustand CRITICAL korrekt als True zurückgegeben wird, ohne dass der Schwellenwert unter 1.0 liegt.