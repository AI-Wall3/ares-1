import math

def classify_state(r, diff, tolerance=0.1):
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff != 0:
        if diff > 0:
            return "CRITICAL"
        else:
            return "COLLAPSE"
    elif abs(diff) >= tolerance and r >= 0:
        return "CRITICAL"
    else:
        return "STABLE"

# Testfälle: (Ressourcen, Diff)
test_cases = [(10, 0.9), (10, -0.1), (0, 0.1), (-5, 0)]
results = [classify_state(r, d) for r, d in test_cases]
assert results[0] == "STABLE", "Testfall (10, 0.9) muss STABLE sein"
assert results[1] == "CRITICAL", "Testfall (10, -0.1) muss CRITICAL sein"
print(f"Ergebnisse: {results}")