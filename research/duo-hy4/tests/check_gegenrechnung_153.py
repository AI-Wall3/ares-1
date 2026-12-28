from gegenrechnung_153 import *
assert classify_state(-1, 0.5) == "OVERFLOW" and classify_state(0, -0.5) == "COLLAPSE" and classify_state(0, 0.5) == "CRITICAL
print("ACCEPTANCE OK")
