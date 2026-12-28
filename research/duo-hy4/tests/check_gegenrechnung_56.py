from gegenrechnung_56 import *
assert check_ares1_state_v2(-3.0, 5.0) == "AUTONOME_KRISE" and check_ares1_state_v2(-6.0, 5.0) == "KOLLAPS" and check_ares1_state_v2(-0.5, 5.0) == "AUTONOME_KRISE"
print("ACCEPTANCE OK")
