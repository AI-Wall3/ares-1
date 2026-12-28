from gegenrechnung_171 import *
assert classify_state(10, 0.1) == "STABLE" and classify_state(0, -0.5) == "COLLAPSE" and classify_state(-1, 0.1) == "OVERFLOW"
print("ACCEPTANCE OK")
