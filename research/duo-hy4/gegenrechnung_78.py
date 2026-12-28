import math
R, CRITICAL_THRESHOLD = 5.0, -2.0
puffer = -4.0
critical_task = True

# Implementierung der Stabilisierungsvalidierung gemäß Steuerung
stabilisierungsvalidierung = abs(puffer + R) < 1.0

# Korrektur der Regel: Priorität wird nur überschaltet, wenn Warnbereich erfüllt UND Stabilisierung möglich
prioritaet_ueberschalten = (puffer >= -R and puffer < CRITICAL_THRESHOLD) and critical_task and stabilisierungsvalidierung

# Validierung des Ergebnisses
assert prioritataet_ueberschalten == True, "Priorität muss überschaltet werden"
assert not (puffer < -R), "Keine Krise darf ausgelöst werden"
print(f"Testfall: P={puffer}, Krise: {puffer < -R}, Prioritaet_ueberschalten: {prioritaet_ueberschalten}")