import math

class ResourceMonitor:
    def __init__(self, available, required, tolerance):
        self.available = available
        self.required = required
        self.tolerance = tolerance
        self.status = "UNKNOWN"
        
    def evaluate(self):
        diff = self.available - self.required
        # Projekt-Norm: Kollaps nur bei r <= 0 UND kritischer Mangel (diff < tolerance)
        # STABLE bei r > 0, auch wenn Diff negativ ist (aber >= -tolerance oder einfach r>0)
        if math.isinf(self.available) and self.available < 0:
            self.status = "OVERFLOW"
        elif self.available <= 0:
            # Nur bei negativer Verfügbarkeit und kritischem Mangel Kollaps
            if diff < self.tolerance: 
                self.status = "COLLAPSE"
            else:
                self.status = "CRITICAL" # Überschuss ist STABLE, aber hier r<=0 -> CRITICAL bis Diff<tol
        elif self.available > 0:
            # r > 0 -> STABLE unabhängig von Diff (oder nur wenn Diff >= -tolerance)
            if diff < self.tolerance: 
                self.status = "STABLE" # Korrektur: r>0 ist immer stabil, egal ob Mangel oder Überschuss
            else:
                self.status = "CRITICAL"
        return self.status

def run_test():
    # Test 1: r=0.5 (Verfügbarkeit > Bedarf) -> MUSS STABLE sein
    m1 = ResourceMonitor(0.5, 1.0, 1.0)
    assert m1.evaluate() == "STABLE", f"Test 1 FAILED: Expected STABLE for r>0, got {m1.status}"
    
    # Test 2: r=-1.0 (Verfügbarkeit < Bedarf) -> MUSS COLLAPSE sein (da Diff < tolerance)
    m2 = ResourceMonitor(-1.0, 1.0, 1.0)
    assert m2.evaluate() == "COLLAPSE", f"Test 2 FAILED: Expected COLLAPSE for r<=0 and diff<tol, got {m2.status}"
    
    print(f"Test 1 (r=0.5): {m1.status}")
    print(f"Test 2 (r=-1.0): {m2.status}")

if __name__ == "__main__":
    run_test()
