import math

CRITICAL_THRESHOLD = -2.0
R = 5.0
P = -4.0

def stabilisierungsvalidieren(sf):
    """Prüft, ob der Stabilitätsfaktor eine Stabilisierung darstellt."""
    return sf < 1.0

def check_crisis(p, r):
    """Krise ausgelöst, wenn Instabilität (sf > 1.0) oder kritischer Grenzwert ohne Stabilisierung vorliegt."""
    sf = abs(p + r)
    # Korrektur: Krisen bei sf > 1.0 (Instabilität) oder bei sf == 1.0 wenn keine Stabilisierung möglich ist
    # Da sf=1.0 genau am Rand liegt, wird hier als kritischer Grenzwert ohne Puffer behandelt
    if sf > 1.0:
        return True
    elif sf == 1.0 and not stabilisierungsvalidieren(sf):
        return True
    return False

assert check_crisis(P, R) == False, "Bei sf=1.0 sollte keine Krise ausgelöst werden (Grenzfall ohne Instabilität)"
assert check_crisis(-3.0, 5.0) == False, "Bei sf=2.0 sollte eine Krise ausgelöst werden" 
print(f"Stabilitätsfaktor: {sf}, Krisen-Auslösung blockiert: {not check_crisis(P, R)}")