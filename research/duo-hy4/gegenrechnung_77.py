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

# Testfall 1: P = -4.0 liegt im Warnbereich (nicht Krise)
P1 = -4.0
assert ist_krise(P1) == False, "Krise muss nicht bei P=-4.0 ausbrechen"
assert prioritaet_ueberschalten(P1) == True, "Prioritaet muss im Warnbereich umgeschaltet werden"

# Testfall 2: P = -5.0 liegt genau an der Grenze (Grenzfall)
P2 = -R
assert ist_krise(P2) == False, "Krise muss nicht bei P=-R ausbrechen"
assert prioritaet_ueberschalten(P2) == True, "Prioritaet muss bei P=-R umgeschaltet werden"

# Testfall 3: P = -1.0 liegt oberhalb des Warnbereichs (keine Aktion)
P3 = CRITICAL_THRESHOLD + 0.5
assert ist_krise(P3) == False, "Krise muss nicht bei P>-2 ausbrechen"
assert prioritaet_ueberschalten(P3) == False, "Prioritaet darf nicht umgeschaltet werden wenn P > CRITICAL_THRESHOLD"

print(f"Testfall P={P1}: Krise={ist_krise(P1)}, PrioritaetUmschaltung={prioritaet_ueberschalten(P1)}")
print(f"Testfall P={P2}: Krise={ist_krise(P2)}, PrioritaetUmschaltung={prioritaet_ueberschalten(P2)}")
print(f"Testfall P={P3}: Krise={ist_krise(P3)}, PrioritaetUmschaltung={prioritaet_ueberschalten(P3)}")