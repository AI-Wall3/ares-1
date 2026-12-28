# Ares1 Entwurf 207
## Ziel & Bereich
Validierung des autonomen Entscheidungsmechanismus für Ares1 unter Bedingungen von Ressourcenknappheit, Arbeitsteilung und plötzlichen Krisenereignissen gemäß Projekt-Forschungsauftrag.
## Regel & Mechanik
Die 'Krisen-Schwellenkennzahl' (CRISIS_THRESHOLD) berechnet sich als Summe aus Basis-Toleranz, Unsicherheitsfaktoren, Ressourcenvarianz, Verhandlungsverzögerung und explizitem Rauschen. Der Zustand CRITICAL wird ausgelöst, wenn der aktuelle Unterschied (DIFF) die berechnete Toleranzgrenze überschreitet ODER ein Simuliertes Krisenereignis (Simulated_Crash) aktiv ist.
## Test
Testfall: DIFF=0.85, Effektive Toleranz=0.79, Simulated_Crash=True. Erwartetes Ergebnis: CRITICAL muss aktiv sein, da die Differenz die Toleranzgrenze überschreitet und ein Krisenereignis vorhanden ist.
