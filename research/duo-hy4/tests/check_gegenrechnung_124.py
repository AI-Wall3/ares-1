from gegenrechnung_124 import *
core = Ares1Core(); assert core.check_status(1.0) == 'STABLE' and core.check_status(1.0 + 1e-10) == 'COLLAPSE' and core.check_status(0.9) == 'OPERATIONAL'
print("ACCEPTANCE OK")
