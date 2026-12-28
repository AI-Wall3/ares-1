# Ares1 Entwurf 211
## Ziel & Bereich
Validierung des 'Adaptiven Krisen-Schwellens' in der Mars-Kolonie-Sandbox unter Bedingungen von Ressourcenknappheit und fehlender kollektiver Entscheidungsfindung. Der Fokus liegt auf der dynamischen Reduktion der Toleranzgrenze bei simulierten Katastrophenereignissen.
## Regel & Mechanik
Die Kennzahl 'Adaptive_Critical_Threshold' berechnet sich als: `CRITICAL = (diff > dynamic_tolerance) AND simulated_crash AND NOT collective_decision_made`, wobei `dynamic_tolerance` bei aktivem Crash um 30% sinkt, wenn keine kollektive Entscheidung vorliegt. Dies simuliert die erhöhte Fragilität des Systems unter Stress.
## Test
Erstelle einen Python-Testfall in `test_211.py`, der eine Instanz von `Ares1KrisenModell` initialisiert, `simulated_crash` auf True setzt und `collective_decision_made` auf False belässt. Verifiziere mit einem Assert, dass die Funktion `berechne_krisenzustand()` den Wert 'CRITICAL' zurückgibt, da der Unterschied (0.75) die reduzierte Toleranzgrenze (0.28) überschreitet.