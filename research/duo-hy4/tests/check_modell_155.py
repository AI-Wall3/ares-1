from modell_155 import *
assert Ares1ResourceMonitor().classify_state(-1, 0.5) == 'OVERFLOW' and Ares1ResourceMonitor().classify_state(0, -0.1) == 'COLLAPSE'
print("ACCEPTANCE OK")
