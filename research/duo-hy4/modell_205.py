import math

tolerance = 0.90
uncertainty = 0.10
safety_factor = 1.5
resource_variance = 0.05
negotiation_delay = 0.20
noise_model_variance = 0.03
simulated_crash = False

def calculate_effective_tolerance():
    return tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_model_variance

def check_critical_state(diff):
    eff_tol = calculate_effective_tolerance()
    is_critical = diff > eff_tol or simulated_crash
    return is_critical, eff_tol

# Testfall: Diff unter Toleranz, aber Crash aktiviert
diff_value = 0.85
is_crit, tol_val = check_critical_state(diff_value)
assert is_crit == True, "CRITICAL sollte bei aktivem Crash ausgelöst werden"
assert abs(tol_val - (tolerance + uncertainty * safety_factor + resource_variance * negotiation_delay + noise_model_variance)) < 1e-6, "Toleranzberechnung ist inkorrekt"
print(f"Diff: {diff_value}, Eff. Tolerance: {tol_val:.4f}, Status: CRITICAL={is_crit}")