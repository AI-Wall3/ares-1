from gegenrechnung_125 import *
assert core.check_state(1.0) == "STABLE" and core.check_state(1.0 + 1e-10) == "OPERATIONAL
print("ACCEPTANCE OK")
