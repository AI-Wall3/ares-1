import math

# Konstanten nach Schnittstellenrealität (start_ares1.ps1, duo_server.py)
R = 5.0
CRITICAL_THRESHOLD = -2.0

def ist_krise(puffer):
    """Krise nur bei puffer < -R (Schnittstellenrealität)"""
    return puffer < -R

def prioritaet_ueberschalten(puffer):
    """Automatische Umschaltung im Warnbereich [-R, CRITICAL_THRESHOLD)"""
    return (puffer >= -R and puffer < CRITICAL_THRESHOLD)

# Testfall: P = -4.0 liegt im Warnbereich (nicht Krise)
P = -4.0

assert ist_krise(P) == False, "Krise muss nicht bei P=-4.0 ausbrechen"
assert prioritaet_ueberschalten(P) == True, "Priorität muss im Warnbereich umgeschaltet werden"

print(f"Testfall P={P}: Krise={ist_krise(P)}, PrioritaetUmschaltung={prioritaet_ueberschalten(P)}")