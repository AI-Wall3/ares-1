import math

CRITICAL_THRESHOLD = -5.0
R = 5.0

def check_autonomous_crisis(puffer):
    return puffer < CRITICAL_THRESHOLD and puffer > -R

# Testfall: Puffer -3.0 (kritisch, aber nicht unter R)
puffer_test = -3.0
is_crisis = check_autonomous_crisis(puffer_test)

assert is_crisis == True, "Puffer -3.0 muss als autonome Krise erkannt werden"
assert puffer_test > -R, "Puffer -3.0 liegt über der unteren Grenze -5.0"

print(f"Testfall P={puffer_test}: Autonome Krise erkannt = {is_crisis}, Konsistenz mit Schnittstelle: OK")