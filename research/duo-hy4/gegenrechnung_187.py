import math

def classify_state(r: float, diff: float, tolerance: float = 0.4) -> str:
    # Ares1-Ressourcen-Normen: Negative Werte sind physikalisch unmöglich (OVERFLOW)
    if r < 0:
        return 'OVERFLOW'
    # Abstimmungs-Normen: Abweichung unter Toleranz garantiert STABLE, sonst CRITICAL
    elif diff == 0 or abs(diff) <= tolerance:
        return 'STABLE'
    else:
        return 'CRITICAL'

# Unabhängige Gegenrechnung mit expliziten Szenarien aus Ares1-Sandbox
assert classify_state(-5.0, 1.0, 0.4) == 'OVERFLOW', "Negative Ressourcen (r<0) müssen OVERFLOW auslösen"
assert classify_state(10.0, 0.3, 0.4) == 'STABLE', "Abweichung 0.3 ist unter Toleranz 0.4 -> STABLE"
assert classify_state(10.0, 0.5, 0.4) == 'CRITICAL', "Abweichung 0.5 überschreitet Toleranz 0.4 -> CRITICAL"
print(f"Test (10.0, 0.3): {classify_state(10.0, 0.3, 0.4)}")
print(f"Test (10.0, 0.5): {classify_state(10.0, 0.5, 0.4)}")