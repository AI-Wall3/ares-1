import math

def calculate_effective_tolerance(base_tol, uncertainty, safety_factor, resource_variance, negotiation_delay, noise_var):
    return base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var

def check_critical_state(diff, effective_tol, simulated_crash):
    return diff > effective_tol or simulated_crash

# Parameter gemäß Mars-Kolonie-Norm und B's Korrektur
base_tol = 0.5
uncertainty = 0.1
safety_factor = 1.2
resource_variance = 0.3
negotiation_delay = 0.4
noise_var = 0.05
diff = 0.85
simulated_crash = True

# Berechnung der effektiven Toleranzgrenze
eff_tol = calculate_effective_tolerance(base_tol, uncertainty, safety_factor, resource_variance, negotiation_delay, noise_var)

# Prüfung des kritischen Zustands
is_critical = check_critical_state(diff, eff_tol, simulated_crash)

assert abs(eff_tol - (base_tol + 1.0 + 0.35 + 0.05)) < 1e-6, "Toleranzberechnung ist mathematisch inkorrekt"
assert is_critical == True, "CRITICAL sollte ausgelöst werden, da diff > eff_tol oder simulated_crash aktiv ist"

print(f"Effektive Toleranz: {eff_tol:.2f}, Ist CRITICAL aktiv: {is_critical}")