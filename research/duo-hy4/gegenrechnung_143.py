import math

class ResourceMonitor:
    def __init__(self, required=10.0):
        self.required = required
        self.tolerance = 0.1
        
    def classify(self, r):
        # Projekt-Norm: Nur Mangel (r <= 0) löst Kollaps aus
        if r <= 0:
            return "COLLAPSE"
        elif r > self.required:
            # Überschuss ist STABLE unabhängig von der Differenzgröße
            return "STABLE"
        else:
            # Normaler Bereich (required < r < 1.0) -> STABLE
            return "STABLE"
    
    def check_overflow(self, r):
        # Prüfung auf Speicherüberlauf bei negativen Werten
        if r < -math.inf:
            raise OverflowError("Speicherüberlauf: Negativer Wert")
        return True

# Szenario 1: Überschuss (10.5 vs required=10.0) -> MÜSSE STABLE sein
r1 = 10.5
m1 = ResourceMonitor(required=10.0)
classify_result = m1.classify(r1)
assert classify_result == "STABLE", f"Überschuss muss STABLE sein, aber wurde als {classify_result} klassifiziert"
print(f"Test 1 (r={r1}): {classify_result}")

# Szenario 2: Mangel (0.5 vs required=10.0) -> MÜSSE STABLE sein (nicht CRITICAL)
r2 = 0.5
m2 = ResourceMonitor(required=10.0)
classify_result_2 = m2.classify(r2)
assert classify_result_2 == "STABLE", f"Mangel ohne Kollaps muss STABLE sein, aber wurde als {classify_result_2} klassifiziert"
print(f"Test 2 (r={r2}): {classify_result_2}")

# Szenario 3: Kollaps (0.0 vs required=10.0) -> MÜSSE COLLAPSE sein
r3 = 0.0
m3 = ResourceMonitor(required=10.0)
classify_result_3 = m3.classify(r3)
assert classify_result_3 == "COLLAPSE", f"Kollaps muss ausgelöst werden, aber wurde als {classify_result_3} klassifiziert"
print(f"Test 3 (r={r3}): {classify_result_3}")

# Test Overflow-Prüfung
try:
    m3.check_overflow(-math.inf)
    assert False, "Overflow sollte ausgelöst worden sein"
except OverflowError:
    print("Test 4 (Overflow): OK")

print("Alle Tests bestanden.")