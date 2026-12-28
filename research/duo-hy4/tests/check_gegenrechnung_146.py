from gegenrechnung_146 import *
assert calculate_status(0.5, 0.3, 0.2) == 'STABLE' and calculate_status(-1.0, -0.5, 0.2) == 'COLLAPSE'
print("ACCEPTANCE OK")
