from gegenrechnung_154 import *
assert classify_state(-1, 5) == 'OVERFLOW' and classify_state(0, -1) == 'COLLAPSE' and classify_state(0, 1) == 'CRITICAL'
print("ACCEPTANCE OK")
