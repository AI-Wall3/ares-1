import math

# Ares1 Labor HY4 - Modell 55
R = 5.0 # Kollapsschwellenwert
puffer = -3.0 # Simulierte Ressourcensituation

# Definition der Zustände gemäß B-Korrektur
ist_kollaps = puffer < -R
ist_autonome_krise = puffer >= -R and puffer < 0

# Prüfung physikalischer Konsistenz
assert ist_autonome_krise, f"Autonome Krise nicht erkannt für {puffer} bei R={R}"
assert not ist_kollaps, f"Falscher Kollapsschwellenwert erreicht bei {puffer}"

# Ergebnis ausgeben
status = "AUTONOME_KRISE" if ist_autonome_krise else "KOLLAPS" if ist_kollaps else "STABIL"
print(f"Status: {status}, Puffer: {puffer}, R: {R}")