import math

def calculate_crisis_threshold(base_tol, uncertainty, safety_factor, resource_variance, negotiation_delay, noise_var):
    return base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var

def check_critical_state(diff, threshold, simulated_crash, collective_decision_made):
    is_critical = (diff > threshold) or simulated_crash
    critical_state = is_critical and diff > 0.9
    return critical_state

# Parameter
base_tol = 0.5
uncertainty = 0.1
safety_factor = 1.2
resource_variance = 0.3
negotiation_delay = 0.2
noise_var = 0.1
diff = 0.8
simulated_crash = True
collective_decision_made = False

# Berechnung
threshold = calculate_crisis_threshold(base_tol, uncertainty, safety_factor, resource_variance, negotiation_delay, noise_var)
result = check_critical_state(diff, threshold, simulated_crash, collective_decision_made)

assert threshold > 1.0, "Schwellenwert muss absolut überschritten werden"
assert result == True, "Krisenzustand muss bei Crash und hoher Differenz aktiviert sein"
print(f"CRISIS_THRESHOLD: {threshold:.2f}, CRITICAL_STATE: {result}")