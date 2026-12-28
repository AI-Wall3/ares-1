from gegenrechnung_149 import *
assert classify_status(0.5, 0.3, 0.2) == 'STABLE' and classify_status(-1, 0.5, 0.2) == 'OVERFLOW' and classify_status(0, -0.1, 0.2) == 'COLLAPSE'
print("ACCEPTANCE OK")
