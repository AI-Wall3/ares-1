from gegenrechnung_24 import *
assert check_crisis(0, 5, 10) == True and check_crisis(-5, 5, 10) == True and check_crisis(10, 10, 10) == True and check_crisis(10, 9, 10) == False
print("ACCEPTANCE OK")
