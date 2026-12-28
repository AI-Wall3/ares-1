import math
def classify_state(r: float, diff: float, tolerance: float = 0.05) -> str:
    """Ares1-Zustandsklassifikation mit Projekt-Normen."""
    if r < 0:
        return "OVERFLOW"
    elif abs(diff) >= tolerance:
        return "CRITICAL"
    else:
        return "STABLE"

assert classify_state(10, 0.9) == "CRITICAL", "Testfall (10, 0.9) muss CRITICAL sein."
assert classify_state(-5, 0.1) == "OVERFLOW", "Negative Ressourcenwerte lösen OVERFLOW aus."
print(f"Zustand(10, 0.9): {classify_state(10, 0.9)}")
print(f"Zustand(-5, 0.1): {classify_state(-5, 0.1)}")