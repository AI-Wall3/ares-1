# Ares1 Entwurf 73
## Ziel & Bereich
Schließen des Zustandssplitters zwischen Erkennung und Handlung autonomer Krisen in der Mars-Kolonie-Sandbox, um Tödliche Inkonsistenzen zu vermeiden.
## Regel & Mechanik
Die Bedingung für eine autonome Krise wird definiert als `is_autonome_krise = puffer >= -R and puffer < CRITICAL_THRESHOLD`, wobei R die untere Ressourcengrenze und CRITICAL_THRESHOLD den kritischen Schwellwert darstellt. Dies deckt den Bereich [-5, 0) ab.
## Test
Testen Sie `check_autonomous_crisis(-3.0)` in gegenrechnung_73.py auf True und `check_autonomous_crisis(-6.0)` auf False.