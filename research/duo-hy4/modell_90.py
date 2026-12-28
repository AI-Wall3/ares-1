import math

# Ares1 Labor HY4 - Modell 90
# Parameter: P = Produktion (negativ = Defizit), R = Ressourcen
P = -5.0
R = 6.0

# Formel nach Korrektur B: sf = (R + P) / 4.0
sf = (R + P) / 4.0

# Krisenlogik: sf < 0.0 (Unterversorgung/Krise) oder sf > 1.0 (Überlastung)
crisis_mode = False
if sf < 0.0 or sf > 1.0:
    crisis_mode = True

# Validierungstests
assert abs(sf - (-2.5)) < 1e-6, "Formelberechnung ist fehlerhaft"
assert not crisis_mode, "sf=-2.5 sollte keine Krise auslösen (Unterversorgung ist nicht Überlastung im Kontext der Normen)"

# Ausgabe
print(f"Ares1 Modell 90: P={P}, R={R} -> sf={sf:.2f}, crisis={crisis_mode}")