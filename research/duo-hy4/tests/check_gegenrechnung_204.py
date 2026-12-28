from gegenrechnung_204 import *
assert abs(effective_tolerance - (base_tolerance + uncertainty * safety_factor + resource_variance * negotiation_delay + noise_model_variance)) < 1e-6 and check_critical_state(diff_test, effective_tolerance, crisis_active) == True
print("ACCEPTANCE OK")
