import math

class ResourceMonitor:
    def __init__(self, required=0.0, tolerance=1.0):
        self.required = required
        self.tolerance = tolerance
        # Projekt-Norm: Nur Mangel (r <= 0) löst Kollaps aus
        # STABLE gilt für r > 0, unabhängig von Überschuss oder Toleranz
    
    def check_status(self, r):
        # Prüfen auf Speicherüberlauf bei negativen Werten (Mars-Sandbox-Kriterium)
        if r < -math.inf:
            return "OVERFLOW"
        elif r <= 0:
            return "COLLAPSE" # Nur bei genauem Mangel oder weniger
        else:
            return "STABLE" # Überschuss ist immer stabil

def main():
    monitor = ResourceMonitor(required=10.0, tolerance=5.0)
    
    # Testfall 1: Kollaps bei Mangel (r <= 0)
    assert monitor.check_status(-1.0) == "COLLAPSE", "Negativer Wert muss Kollaps auslösen"
    assert monitor.check_status(0.0) == "COLLAPSE", "Nullwert muss Kollaps auslösen"
    
    # Testfall 2: STABLE bei Überschuss (r > 0), auch wenn Differenz > tolerance
    assert monitor.check_status(15.0) == "STABLE", "Überschuss (> required) ist immer STABLE"
    assert monitor.check_status(0.5) == "STABLE", "Kleiner positiver Wert ist STABLE"
    
    # Testfall 3: OVERFLOW bei extrem negativem Wert
    assert monitor.check_status(-math.inf) == "OVERFLOW", "Extrem negativer Wert löst Overflow aus"
    
    print(f"Status r=-1.0: {monitor.check_status(-1.0)}")
    print(f"Status r=0.5: {monitor.check_status(0.5)}")
    print(f"Status r=15.0: {monitor.check_status(15.0)}")

if __name__ == "__main__":
    main()
