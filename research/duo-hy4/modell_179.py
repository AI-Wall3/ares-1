import math

def classify_state_179(r: float, diff: float, tolerance: float = 0.05) -> str:
    """Ares1-Zustandsklassifikation mit korrigierter Gleichung."""
    if r < 0:
        return "OVERFLOW"
    elif abs(diff) >= tolerance:
        return "CRITICAL"
    else:
        return "STABLE"

# Testfälle basierend auf gegenpruefung_179.md
test_cases = [
    (10, 0.9),      # diff=0.1 -> CRITICAL
    (10, 0),        # diff=0 -> STABLE
    (-1.0, 0.1),    # r<0 -> OVERFLOW
    (10, 0.05),     # diff=0.05 -> CRITICAL
]

results = []
for r, d in test_cases:
    res = classify_state_179(r, d)
    results.append(res)
    print(f"Test({r}, {d}) -> {res}")

assert results[0] == "CRITICAL", "Testfall (10, 0.9) muss CRITICAL sein"
assert results[1] == "STABLE", "Grenzfall diff=0 muss STABLE sein"
assert results[2] == "OVERFLOW", "Negative Ressourcen r<0 muss OVERFLOW sein"
assert results[3] == "CRITICAL", "Testfall (10, 0.05) muss CRITICAL sein"

print("Alle Tests bestanden.")