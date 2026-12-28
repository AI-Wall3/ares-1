import math

def classify_state(r, diff, tolerance=0.1):
    # Projekt-Norm: Nur exakte Werte akzeptiert, Verlust bei Nullrest kritisch
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff < 0:
        return "COLLAPSE"
    elif r == 0 and diff > 0:
        return "CRITICAL" # Positiver Verlust bei Nullrest ist kritisch
    elif r >= 0 and abs(diff) >= tolerance:
        return "CRITICAL"
    else:
        return "STABLE"

# Testfälle nach Projekt-Norm (Gegenrechnung)
assert classify_state(-1, 0.5, 0.1) == "OVERFLOW", "Negativer Rest muss OVERFLOW sein"
assert classify_state(0, -0.5, 0.1) == "COLLAPSE", "Nullrest mit Verlust muss COLLAPSE sein"
assert classify_state(10, 0.9, 0.1) == "STABLE", "Positiver Rest unter Toleranz ist STABLE"
assert classify_state(0, 0.5, 0.1) == "CRITICAL", "Nullrest mit positiver Differenz (Verlust) ist CRITICAL"
print(f"State(-1, 0.5): {classify_state(-1, 0.5, 0.1)}")
print(f"State(0, -0.5): {classify_state(0, -0.5, 0.1)}")
print(f"State(10, 0.9): {classify_state(10, 0.9, 0.1)}")
print(f"State(0, 0.5): {classify_state(0, 0.5, 0.1)}")