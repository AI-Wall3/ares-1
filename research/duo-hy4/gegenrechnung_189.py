import math

def classify_state(r, diff, tolerance=0.4):
    # Korrekte Prioritätslogik: OVERFLOW bei r<0 hat höchste Priorität
    if r < 0:
        return "OVERFLOW"
    # STABLE gilt strikt bei diff==0 oder abs(diff) <= tolerance (ohne Epsilon)
    elif diff == 0 or abs(diff) <= tolerance:
        return "STABLE"
    else:
        return "CRITICAL"

# Testfälle: Grenzwertfall muss STABLE sein, da abs(0.4) == 0.4
test_cases = [
    (10.0, 9.6, "STABLE"), # abs(0.4) <= 0.4 -> STABLE
    (10.0, 10.0, "STABLE"), # diff=0 -> STABLE
    (-5.0, 0.0, "OVERFLOW"), # r<0 -> OVERFLOW
    (10.0, 9.2, "CRITICAL"), # abs(0.8) > 0.4 -> CRITICAL
]

for r, d, expected in test_cases:
    result = classify_state(r, d)
    assert result == expected, f"Fehler bei ({r}, {d}): Erwartet {expected}, erhielt {result}"
    print(f"Test ({r}, {d}) -> {result}")

print("Alle Tests bestanden.")