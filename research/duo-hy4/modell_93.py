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

# Testfall: P=-5.0 (Verlust), R=6.0
r = 6.0
p = -5.0
sf = calculate_sf(r, p)
status = check_status(sf)

assert abs(sf + 2.5) < 1e-6, f"SF-Berechnung falsch: {sf}"
assert status == "COLLAPSE", f"Status sollte COLLAPSE sein bei sf={sf}, nicht {status}"
print(f"R={r}, P={p} -> SF={sf:.2f}, Status={status}")