import math

def calculate_sf(P, R):
    return (P + R) / 4.0 + P / 4.0

def is_crisis_active(sf):
    return sf > 1.0

# Testfall: P=-5.0, R=6.0 -> sf=1.25 (Krise)
P = -5.0
R = 6.0
sf = calculate_sf(P, R)
assert is_crisis_active(sf) == True, "Krise sollte bei sf>1.0 aktiviert werden"
print(f"Testfall P={P}, R={R} -> sf={sf}: Krise aktiviert, OK")

# Testfall: P=-4.0, R=5.0 -> sf=0.75 (Keine Krise)
P2 = -4.0
R2 = 5.0
sf2 = calculate_sf(P2, R2)
assert is_crisis_active(sf2) == False, "Krise sollte bei sf<=1.0 nicht aktiviert werden"
print(f"Testfall P={P2}, R={R2} -> sf={sf2}: Keine Krise (MaxAusl), OK")