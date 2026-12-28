# Ares1 Entwurf 206
## Ziel & Bereich
Validierung der 'Krisen-Schwellenkennzahl' (CRISIS_THRESHOLD) in der Mars-Kolonie-Sandbox unter Berücksichtigung von Floating-Point-Stabilität und plötzlichen Ressourcenabfällen.
## Regel & Mechanik
Die effektive Toleranzgrenze wird durch Unsicherheit, Ressourcenvarianz, Verhandlungsverzögerung und explizites Rauschen berechnet. Der Zustand CRITICAL wird ausgelöst, wenn der berechnete Unterschied die erhöhte Toleranzgrenze überschreitet ODER ein Krisenereignis (Simulated_Crash) aktiv ist.
## Test
Testfall: Diff=0.85 mit aktivem Simulated_Crash muss CRITICAL=True auslösen, auch wenn diff < eff_tol gilt.