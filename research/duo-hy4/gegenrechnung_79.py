import math

R = 5.0
CRITICAL_THRESHOLD = -2.0
PUFFER = -4.0
CRITICAL_TASK = True

def stabilisierungsvalidieren():
    return abs(PUFFER + R) < 1.0

def prioritaet_ueberschalten():
    return (PUFFER >= -R and PUFFER < CRITICAL_THRESHOLD) and CRITICAL_TASK and stabilisierungsvalidieren()

assert PUFFER in [-R, CRITICAL_THRESHOLD), "Puffer muss im Warnbereich liegen"
assert prioritaet_ueberschalten(), "Prioritaet_ueberschaltung scheitert bei stabiler Allokation"
print(f"Testfall P={PUFFER}: Prioritaet_ueberschalten={prioritaet_ueberschalten()}, Stabilitaet={stabilisierungsvalidieren()}")