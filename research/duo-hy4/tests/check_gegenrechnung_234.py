from gegenrechnung_234 import *
assert simulate_crisis([MarsAgent(reserve=8, active_compensation=False)], 5) == True and not any(a.active_compensation for a in [MarsAgent(reserve=8, active_compensation=False)])
print("ACCEPTANCE OK")
