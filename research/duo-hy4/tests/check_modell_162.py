from modell_162 import *
assert classify_state(10, -0.1) == 'CRITICAL' and classify_state(10, 0.9) == 'STABLE'
print("ACCEPTANCE OK")
