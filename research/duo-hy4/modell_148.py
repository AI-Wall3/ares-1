import math

def classify_status(r, diff, tolerance):
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff < 0:
        return "COLLAPSE"
    elif r > 0 and diff < tolerance:
        return "CRITICAL"
    else:
        return "STABLE"

# Testfälle aus gegenpruefung_148.md und Hypothese
assert classify_status(0.5, 0.3, 0.2) == "STABLE", "Testfall r=0.5 muss STABLE sein"
assert classify_status(-1, -0.5, 0.2) == "OVERFLOW", "Negative Ressourcen muessen OVERFLOW sein"
assert classify_status(0, -0.1, 0.2) == "COLLAPSE", "r=0 und diff<0 muss COLLAPSE sein"

print(f"Test r=0.5: {classify_status(0.5, 0.3, 0.2)}")
print(f"Test r=-1: {classify_status(-1, -0.5, 0.2)}")
print(f"Test r=0: {classify_status(0, -0.1, 0.2)}")