import math

def berechne_stabilitaetsfaktor(puffer, ressourcen):
    return abs(puffer + ressourcen)

def ist_krise_ausgelost(stabilitaetsfaktor):
    # Korrektur: Nur bei < 1.0 wird Krisenmodus aktiviert, da >= 1.0 keine Instabilität impliziert
    return stabilitaetsfaktor < 1.0

# Testfall P=-4.0, R=5.0
P = -4.0
R = 5.0
sf = berechne_stabilitaetsfaktor(P, R)
print(f"Stabilitätsfaktor bei P={P}, R={R}: {sf}")
assert sf == 1.0, "Mathematische Realität: abs(-4.0+5.0) muss 1.0 ergeben"
assert ist_krise_ausgelost(sf) == False, "Korrektur: Bei sf=1.0 darf keine Krisenaktivierung erfolgen"
print("Krisenmodus aktiviert:" if ist_krise_ausgelost(sf) else "Keine Krisenaktivierung (korrekt)")