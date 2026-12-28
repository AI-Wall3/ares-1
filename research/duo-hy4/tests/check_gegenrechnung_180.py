from gegenrechnung_180 import *
assert classify_state(-1.0, 0.1, 0.05) == 'OVERFLOW' and classify_state(10.0, 0.0, 0.05) == 'STABLE' and classify_state(10.0, 0.9, 0.05) == 'CRITICAL'
print("ACCEPTANCE OK")
