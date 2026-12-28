from modell_144 import *
assert monitor.check_status(-1.0) == 'COLLAPSE' and monitor.check_status(0.5) == 'STABLE'
print("ACCEPTANCE OK")
