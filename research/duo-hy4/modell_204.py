import math

def calculate_effective_tolerance(tolerance, uncertainty, safety_factor, resource_variance, negotiation_delay, noise_model_variance):
    return tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_model_variance

def check_critical_state(diff, effective_tolerance, crisis_active):
    is_critical = diff > effective_tolerance or crisis_active
    return is_critical

# Parameter Definition
base_tolerance = 1.0
uncertainty = 0.2
safety_factor = 1.5
resource_variance = 0.3
negotiation_delay = 0.4
noise_model_variance = 0.1
diff_test = 0.85
crisis_active = True

# Berechnung
effective_tolerance = calculate_effective_tolerance(base_tolerance, uncertainty, safety_factor, resource_variance, negotiation_delay, noise_model_variance)
print(f"Effektive Toleranz: {effective_tolerance:.2f}")
print(f"Differenz: {diff_test}")
print(f"Krise aktiv: {crisis_active}")

# Validierung
assert abs(effective_tolerance - (base_tolerance + uncertainty * safety_factor + resource_variance * negotiation_delay + noise_model_variance)) < 1e-6, "Formelberechnung fehlerhaft"
result = check_critical_state(diff_test, effective_tolerance, crisis_active)
assert result == True, "CRITICAL-Zustand sollte aktiv sein, da Krise simuliert ist und diff nicht eff_tol überschreitet"