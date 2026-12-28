import math

def classify_state(r: float, diff: float, tolerance: float = 0.1) -> str:
    """Klassifiziert den Systemzustand nach Projekt-Norm (korrigiert)."""
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff <= 0:
        return "COLLAPSE"
    elif r == 0 and diff > 0:
        return "CRITICAL"
    elif abs(diff) >= tolerance:
        return "CRITICAL"
    else:
        return "STABLE"

# Testfälle basierend auf Dialog und Normen
assert classify_state(10, -0.1) == "CRITICAL", "Testfall (10, -0.1) muss CRITICAL sein"
assert classify_state(10, 0.9) == "STABLE", "Testfall (10, 0.9) muss STABLE sein"
print(f"Systemstatus: {classify_state(10, 0.9)}")