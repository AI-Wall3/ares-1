from gegenrechnung_155 import *
assert Ares1ResourceMonitor().classify_state(10, 0.9) == 'STABLE' and Ares1ResourceMonitor().classify_state(10, 0.02) == 'CRITICAL'
print("ACCEPTANCE OK")
