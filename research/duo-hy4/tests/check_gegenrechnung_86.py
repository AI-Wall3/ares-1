from gegenrechnung_86 import *
assert abs(sf - 1.0) < 1e-6 and not is_crisis_active(sf) and is_max_utilization(sf)
print("ACCEPTANCE OK")
