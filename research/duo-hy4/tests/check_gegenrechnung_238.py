from gegenrechnung_238 import *
crash_detected = check_crisis([Agent(20), Agent(20)]) and not any(a.active_compensation for a in [Agent(20), Agent(20)]); assert crash_detected == True
print("ACCEPTANCE OK")
