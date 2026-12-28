import math

# Ares1-Kollaps-Logik nach Korrektur B-02
RESOURCES = 3
WORKLOAD = 5
THRESHOLD = 2

def check_crisis(r, a): return (r <= 0) or (a >= THRESHOLD)

def run_simulation():
    crisis_state = check_crisis(RESOURCES, WORKLOAD)
    assert RESOURCES > 0 and WORKLOAD < THRESHOLD, "Ressourcen oder Last überschritten"
    print(f"Status: {'CRISIS' if crisis_state else 'STABLE'} (R={RESOURCES}, ATR={WORKLOAD})")

run_simulation()
