# Ares1 Entwurf 208
## Ziel & Bereich
Validierung des 'Krisen-Schwellenkennzahl'-Mechanismus in der Mars-Kolonie-Sandbox unter Berücksichtigung von Ressourcenvarianz, Arbeitsteilung und Krisenszenarien gemäß Projekt-Normen.
## Regel & Mechanik
Die effektive Toleranzgrenze (CRISIS_THRESHOLD) berechnet sich als Summe aus Basis-Toleranz, Unsicherheit, Ressourcenvarianz, Verhandlungsverzögerung und Rauschen. Der Zustand CRITICAL wird ausgelöst, wenn die Differenz den berechneten Schwellenwert überschreitet ODER ein Simuliertes Krisenereignis (Simulated_Crash) aktiv ist. Zusätzlich muss bei CRITICAL eine absolute Differenz > 0.9 vorliegen, um einen kritischen Systemzustand zu bestätigen.
## Test
Testfall: Diff=0.85 sollte NICHT CRITICAL auslösen, da diff < eff_tol und kein Simulated_Crash aktiv ist. Nach Aktivierung von Simulated_Crash muss CRITICAL bei Diff=0.4 ausgelöst werden. Zusätzlich muss geprüft werden, ob die berechnete Toleranzgrenze unter dem absoluten kritischen Schwellenwert (1.0) liegt.
