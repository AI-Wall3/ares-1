import math

CRITICAL_THRESHOLD = -2.0
R = 5.0
P = -4.0
stabilisierungsvalidieren = lambda x: abs(x) < 1.0

def check_crisis(p, r):
    sf = abs(p + r)
    return sf < 1.0 and stabilisierungsvalidieren(sf)

assert check_crisis(P, R) == False, "Krise sollte nicht ausgelöst werden"
print(f"Stabilitätsfaktor: {sf}, Krisen-Auslösung blockiert: {not check_crisis(P, R)}")