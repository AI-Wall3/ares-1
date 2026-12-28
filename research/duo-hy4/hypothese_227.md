# Ares1 Entwurf 227
## Ziel & Bereich
Validierung der Mars-Kolonie-Norm der Arbeitsteilung in der Ressourcensimulation. Sicherstellung, dass CRITICAL-Alarme nur ausgelöst werden, wenn aggregierte Kompensationsraten den Ressourcenabfall nicht stabilisieren.
## Regel & Mechanik
Die globale Kennzahl `global_effective_tolerance` berechnet sich als Summe aller Reservestände plus (Rate mal aktiver Kompensation) für alle Agenten. Ein CRITICAL-Status wird nur ausgelöst, wenn der Status aller Agenten unter dieser Toleranz liegt UND keine aktive Kompensation vorliegt.
## Test
Testfall: Simuliere zwei Agenten mit Reserve 5.0/3.0 und Rate 2.0/1.0 (nur einer aktiv kompensierend). Prüfe, dass `evaluate_critical_status()` trotz niedriger Statuswerte False zurückgibt, da aktive Kompensation existiert.