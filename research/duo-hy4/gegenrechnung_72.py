import math

CRITICAL_THRESHOLD = -5.0
R = 5.0

def check_autonomous_crisis(puffer):
    # Korrektur: Bereich [-R, CRITICAL_THRESHOLD) abdecken
    return puffer >= -R and puffer < CRITICAL_THRESHOLD

# Testfall 1: Puffer im kritischen Bereich (-5, 0)
puffer_test = -3.0
if check_autonomous_crisis(puffer_test):
    print(f"Krise erkannt bei P={puffer_test}")
else:
    print(f"Keine Krise bei P={puffer_test}")

# Testfall 2: Puffer unter -R (sicherer Bereich)
puffer_safe = -6.0
if check_autonomous_crisis(puffer_safe):
    print(f"Fehler: Krise fälschlicherweise erkannt bei P={puffer_safe}")
else:
    print(f"OK: Keine Krise bei P={puffer_safe}")

assert check_autonomous_crisis(-3.0) == True, "Krise im Bereich [-5, 0) nicht erkannt"
assert check_autonomous_crisis(-6.0) == False, "Krise unter -R fälschlicherweise erkannt"
print("Testfall abgeschlossen")