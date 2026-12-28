import math

def calculate_sf(r, p):
    return (r + p) / 4.0

def check_status(sf):
    if sf < -1.0:
        return "COLLAPSE"
    elif sf < 0.0:
        return "CRITICAL"
    else:
        return "NORMAL"

# Szenario: P=-5.0 (Verlust), R=6.0 -> Erwarteter SF = -2.5
r = 6.0
p = -5.0
sf = calculate_sf(r, p)
status = check_status(sf)

# Korrektur der Assertion: Prüfe Abweichung vom erwarteten Wert -2.5
expected_sf = -2.5
assert abs(sf - expected_sf) < 1e-6, f"SF-Berechnung falsch: Erwartet {expected_sf}, berechnet {sf}"
assert status == "COLLAPSE", f"Status sollte COLLAPSE sein bei sf={sf}, nicht {status}"
print(f"R={r}, P={p} -> SF={sf:.2f}, Status={status}")