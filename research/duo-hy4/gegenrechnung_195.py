import math
TOLERANCE = 0.4
def classify(diff):
    return "STABLE" if abs(diff) <= TOLERANCE else "CRITICAL"
# Testfall: Exakter Grenzwert (mathematisch STABLE, aber unsicher in der Praxis)
assert classify(0.4) == "STABLE", "Grenzwert muss STABLE sein"
# Testfall: Minimaler Überschuss mit Floating-Point-Risiko
assert classify(0.4001) == "CRITICAL", "Starkes Überschreiten muss CRITICAL sein"
print(f"TOLERANCE={TOLERANCE}, 0.4->STABLE, 0.4001->CRITICAL")