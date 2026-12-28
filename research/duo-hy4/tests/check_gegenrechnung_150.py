from gegenrechnung_150 import *
assert classify_status(0, 0.1) == "STABLE" and classify_status(-1, -0.5) == "OVERFLOW"
print("ACCEPTANCE OK")
