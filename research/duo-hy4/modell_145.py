import math

class ResourceMonitor:
    def __init__(self, available, required, tolerance):
        self.available = available
        self.required = required
        self.tolerance = tolerance
        self.status = "UNKNOWN"
        
    def evaluate(self):
        diff = self.available - self.required
        if math.isinf(self.available) and self.available < 0:
            self.status = "OVERFLOW"
        elif self.available <= 0 and diff < self.tolerance:
            self.status = "COLLAPSE"
        elif self.available > 0 and diff >= self.tolerance:
            self.status = "STABLE"
        else:
            self.status = "CRITICAL"
        return self.status

def run_test():
    m1 = ResourceMonitor(0.5, 1.0, 1.0)
    assert m1.evaluate() == "STABLE", f"Test 1 failed: {m1.status}"
    m2 = ResourceMonitor(-1.0, 1.0, 1.0)
    assert m2.evaluate() == "COLLAPSE", f"Test 2 failed: {m2.status}"
    print(f"Test 1 (r=0.5): {m1.status}")
    print(f"Test 2 (r=-1.0): {m2.status}")

if __name__ == "__main__":
    run_test()