from gegenrechnung_133 import *
assert classify_state(True, 100.0 + 1e-7, 100.0, tolerance=1e-6) == "STABLE"
print("ACCEPTANCE OK")
