import math

class ResourceMonitor:
    def __init__(self, required=0.0, tolerance=1.0):
        self.required = required
        self.tolerance = tolerance
    
    def check_status(self, r):
        if r <= 0:
            return "COLLAPSE"
        elif r < -math.inf:
            return "OVERFLOW"
        else:
            return "STABLE"

def main():
    monitor = ResourceMonitor()
    assert monitor.check_status(-1.0) == "COLLAPSE", "Negativer Wert muss Kollaps auslösen"
    assert monitor.check_status(0.5) == "STABLE", "Positiver Wert muss STABLE sein"
    print(f"Status r=-1.0: {monitor.check_status(-1.0)}")
    print(f"Status r=0.5: {monitor.check_status(0.5)}")

if __name__ == "__main__":
    main()