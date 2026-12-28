import math

class AresState:
    def __init__(self, r, req, tol=0.1, is_critical=False):
        self.r = r
        self.req = req
        self.tol = tol
        self.is_critical = is_critical

    def classify(self):
        if self.r <= 0:
            return "CRITICAL" # Speicherüberlauf/Mangel
        if self.is_critical and abs(self.r - self.req) > self.tol:
            return "CRITICAL"
        return "STABLE"

# Testfälle: Mangel, Überschuss mit Toleranz, Kritischer Überschuss
s1 = AresState(10.5, 10, tol=0.1, is_critical=False) # STABLE (Überschuss)
s2 = AresState(9.5, 10, tol=0.1, is_critical=True) # CRITICAL (Mangel + kritisch)
s3 = AresState(-5, 10, tol=0.1, is_critical=False) # CRITICAL (Negativ)

assert s1.classify() == "STABLE", "Überschuss muss stabil sein"
assert s2.classify() == "CRITICAL", "Mangel bei kritischer Flagge löst Kollaps"
assert s3.classify() == "CRITICAL", "Negative Werte lösen Kollaps aus"
print(f"s1={s1.classify()}, s2={s2.classify()}, s3={s3.classify()}")