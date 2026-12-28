from modell_114 import *
assert check_critical(-2.5 + 1e-16) == False and check_alarm_rot(0.5 + 1e-10) == True
print("ACCEPTANCE OK")
