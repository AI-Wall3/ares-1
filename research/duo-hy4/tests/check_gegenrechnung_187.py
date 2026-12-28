from gegenrechnung_187 import *
assert classify_state(-5.0, 1.0, 0.4) == 'OVERFLOW' and classify_state(10.0, 0.3, 0.4) == 'STABLE' and classify_state(10.0, 0.5, 0.4) == 'CRITICAL'
print("ACCEPTANCE OK")
