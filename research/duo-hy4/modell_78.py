import math
R, CRITICAL_THRESHOLD = 5.0, -2.0
puffer = -4.0
critical_task = True
prioritaet_ueberschalten = (puffer >= -R and puffer < CRITICAL_THRESHOLD) and critical_task
stabilisierungsvalidierung = abs(puffer + R) < 1.0
if prioritataet_ueberschalten:
    print("Priorität überschaltet, Puffer stabilisiert.")
assert puffer >= -R and puffer < CRITICAL_THRESHOLD, "Puffer muss im Warnbereich liegen"
assert not (puffer < -R), "Keine Krise darf ausgelöst werden"
print(f"Testfall: P={puffer}, Krise: {puffer < -R}, Priorität: {prioritaet_ueberschalten}")