import math
CRITICAL_THRESHOLD = -5.0
R = 5.0

def check_autonomous_crisis(puffer):
    # Korrektur: Bereich [-R, CRITICAL_THRESHOLD) abdecken
    return puffer >= -R and puffer < CRITICAL_THRESHOLD

def run_simulation():
    puffer = -3.0
    is_krise = check_autonomous_crisis(puffer)
    assert is_krise == True, "Krise bei P=-3.0 nicht erkannt"
    # Korrektur: Bedingung muss [-R, CRITICAL_THRESHOLD) widerspiegeln
    assert puffer >= -R and puffer < CRITICAL_THRESHOLD, "Puffer liegt im korrekten kritischen Bereich"
    print(f"Simulation: Puffer={puffer}, Krise={is_krise}, Splitter=GESCHLOSSEN")

if __name__ == "__main__":
    run_simulation()
