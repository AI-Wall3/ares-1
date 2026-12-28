import math

CRITICAL_THRESHOLD = -5.0
R = 5.0

def check_autonomous_crisis(puffer):
    return puffer >= CRITICAL_THRESHOLD and puffer < 0

puffer_test = -3.0
if check_autonomous_crisis(puffer_test):
    print(f"Krise erkannt bei P={puffer_test}")
else:
    print(f"Keine Krise bei P={puffer_test}")

assert check_autonomous_crisis(-4.0) == True, "Krise im Bereich [-5, 0) nicht erkannt"
assert check_autonomous_crisis(-6.0) == False, "Krise unter -R fälschlicherweise erkannt"
print("Testfall abgeschlossen")