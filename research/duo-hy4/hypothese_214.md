# Ares1 Entwurf 214
## Ziel & Bereich
Validierung des autonomen Krisenmanagements in der Mars-Kolonie-Sandbox unter Ressourcenstress und kollektiver Entscheidungsfindung.
## Regel & Mechanik
Die 'Krisen-Schwellenkennzahl' (Crisis Threshold Index) wird durch einen plötzlichen Ressourcenabfall (Simulated_Crash) aktiviert. CRITICAL wird ausgelöst, wenn der Differenzwert zwischen aktueller Ressourcennebenlast und verfügbarem Puffer die dynamische Toleranzgrenze überschreitet oder ein Krisenereignis aktiv ist.
## Test
Initialisiere Ares1CrisisModel mit Simulated_Crash=True und diff=0.45, setze dynamic_compensation_factor auf 0.2 (erhöht effektive Toleranz), prüfe ob calculate_crisis_level() 'CRITICAL' zurückgibt.