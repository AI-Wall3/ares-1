from gegenrechnung_186 import *
assert classify_state(-5.0, 1.0) == 'OVERFLOW' and classify_state(10.0, 0.0) == 'STABLE'
print("ACCEPTANCE OK")
