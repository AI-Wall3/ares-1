import math

def berechne_sf(puffer, ressource):
    return abs(puffer + ressource)

def ist_krise(sf):
    return sf > 1.0

def ist_maximalauslastung(sf):
    return sf == 1.0

# Testfall: P=-4.0, R=5.0 (Maximale Auslastung ohne Krise)
P = -4.0
R = 5.0
sf = berechne_sf(P, R)
assert ist_maximalauslastung(sf), "Zustand muss Maximalauslastung sein"
assert not ist_krise(sf), "Zustand darf keine Krise auslösen"
print(f"Testfall P={P}, R={R} -> sf={sf}: Keine Krise, Maximalauslastung bestätigt")

# Testfall: P=-5.0, R=6.0 (Krise durch Überschreitung)
P2 = -5.0
R2 = 6.0
sf2 = berechne_sf(P2, R2)
assert sf2 > 1.0, "sf muss größer als 1.0 sein"
assert ist_krise(sf2), "Zustand muss eine Krise auslösen"
print(f"Testfall P={P2}, R={R2} -> sf={sf2}: Krise aktiviert")