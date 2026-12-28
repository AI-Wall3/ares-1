from gegenrechnung_161 import *
assert classify_state(10, -0.1) == 'STABLE' and classify_state(0, 0.5) == 'CRITICAL'
print("ACCEPTANCE OK")
