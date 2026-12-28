from gegenrechnung_169 import *
assert classify_state(10, 0.1) == "STABLE" and classify_state(0, 0.1) == "CRITICAL" and classify_state(0, -0.1) == "COLLAPSE" and classify_state(-5, 0.1) == "OVERFLOW"
print("ACCEPTANCE OK")
