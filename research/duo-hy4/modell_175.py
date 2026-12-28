import math

def classify_state(r: float, diff: float, tolerance: float = 0.05) -> str:
    """Ares1-Ressourcenklassifizierung nach Projekt-Norm."""
    if r < 0:
        return "OVERFLOW"
    elif abs(diff) >= tolerance:
        return "CRITICAL"
    else:
        return "STABLE"

# Testfall: Ressourcen=10, Differenz=0.1 (überschreitet Toleranz 0.05)
r = 10.0
diff = 0.1
result = classify_state(r, diff)

assert result == "CRITICAL", f"Fehler: Erwartet CRITICAL, erhielt {result}"
print(f"Status für r={r}, diff={diff}: {result}")