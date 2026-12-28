import math

def calculate_sf(P, R):
    return (P + R) / 4.0

def is_crisis_active(sf):
    return sf > 1.0

# Testfall: P=-4.0, R=5.0 -> sf=1.0 (MaxAusl, keine Krise)
P = -4.0
R = 5.0
sf = calculate_sf(P, R)
assert is_crisis_active(sf) == False, "Krise sollte bei sf==1.0 nicht aktiviert werden"
print(f"Testfall P={P}, R={R} -> sf={sf}: Keine Krise (MaxAusl), OK")

# Testfall: P=-5.0, R=6.0 -> sf=1.25 (Krise)
P2 = -5.0
R2 = 6.0
sf2 = calculate_sf(P2, R2)
assert is_crisis_active(sf2) == True, "Krise sollte bei sf>1.0 aktiviert werden"
print(f"Testfall P={P2}, R={R2} -> sf={sf2}: Krise aktiviert, OK")