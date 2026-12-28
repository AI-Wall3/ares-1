from gegenrechnung_151 import *
assert classify_resource(0, -1) == 'COLLAPSE' and classify_resource(-1, 5) == 'OVERFLOW' and classify_resource(0, 0) == 'STABLE'
print("ACCEPTANCE OK")
