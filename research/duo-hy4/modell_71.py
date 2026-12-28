import math
CRITICAL_THRESHOLD = -5.0
R = 5.0

def check_autonomous_crisis(puffer):
    return puffer >= CRITICAL_THRESHOLD and puffer < 0

def run_simulation():
    puffer = -3.0
    is_krise = check_autonomous_crisis(puffer)
    assert is_krise == True, "Krise bei P=-3.0 nicht erkannt"
    assert puffer > -R and puffer < CRITICAL_THRESHOLD, "Puffer liegt im kritischen Bereich"
    print(f"Simulation: Puffer={puffer}, Krise={is_krise}, Splitter=GESCHLOSSEN")

if __name__ == "__main__":
    run_simulation()