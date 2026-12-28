from gegenrechnung_129 import *
assert check_resource_state(100.0, 100.0) == 'CRITICAL' and check_resource_state(100.0 + 1e-10, 100.0) == 'STABLE'
print("ACCEPTANCE OK")
