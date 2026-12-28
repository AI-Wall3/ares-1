import math

critical_threshold = -2.0
R = 5.0
P = -4.0

def calculate_stability_factor(p, r):
    return abs(p + r)

def is_crisis_active(sf):
    # Korrektur: sf=1.0 blockiert Krisen, nur sf>1.0 aktiviert sie
    return sf > 1.0

sf = calculate_stability_factor(P, R)
assert sf == 1.0, "Stabilitätsfaktor muss genau 1.0 sein"
assert not is_crisis_active(sf), "Krise darf bei sf=1.0 nicht aktiviert werden"
print(f"Testfall P={P}, R={R}: Stabilitätsfaktor={sf}, Krisen-Aktivierung blockiert=True")