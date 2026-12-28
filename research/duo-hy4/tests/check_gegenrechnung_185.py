from gegenrechnung_185 import *
assert classify_state(-5.0, 1.0) == 'OVERFLOW' and classify_state(10.0, 10.0) == 'STABLE' and classify_state(10.0, 15.0) == 'CRITICAL'
print("ACCEPTANCE OK")
