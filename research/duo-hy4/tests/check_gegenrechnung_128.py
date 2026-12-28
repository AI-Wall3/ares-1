from gegenrechnung_128 import *
assert check_state(1.0) == 'COLLAPSE' and check_state(1.0 + 1e-10) == 'STABLE'
print("ACCEPTANCE OK")
