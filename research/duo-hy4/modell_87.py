import math

def berechne_sf(puffer, ressource):
    return abs(puffer + ressource)

def ist_krise(sf):
    return sf > 1.0

def ist_maximalauslastung(sf):
    return sf == 1.0

# Testfall: P=-4.0, R=5.0
P = -4.0
R = 5.0
sf = berechne_sf(P, R)

assert ist_maximalauslastung(sf), "Zustand muss Maximalauslastung sein"
assert not ist_krise(sf), "Zustand darf keine Krise auslösen"
print(f"Testfall P={P}, R={R} -> sf={sf}: Keine Krise, Maximalauslastung bestätigt")