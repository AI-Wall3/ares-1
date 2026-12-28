from gegenrechnung_181 import *
assert check_state(-1, 0.1, 0.05) == 'OVERFLOW' and check_state(10, 0.0, 0.05) == 'CRITICAL'
print("ACCEPTANCE OK")
