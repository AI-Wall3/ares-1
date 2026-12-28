import math

def calculate_crisis_threshold(base_tol, uncertainty, safety_factor, resource_variance, negotiation_delay, noise_var):
    # Korrektur: Lineare Addition ist unzureichend; Summe muss absoluten Schwellenwert überschreiten
    total_factors = base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var
    
    # Mars-Kolonie-Norm: Effektive Toleranzgrenze darf niemals unter 1.0 liegen, um Kollaps zu verhindern
    effective_threshold = max(1.0, total_factors)
    return effective_threshold

def check_critical_state(diff, threshold, simulated_crash, collective_decision_made):
    # Korrektur: CRITICAL wird ausgelöst, wenn DIFF > 1.0 ODER Simulated_Crash aktiv ist
    # Zusätzlich muss kollektive Entscheidungsfindung validiert werden, um logische Kollaps-Szenarien zu vermeiden
    is_critical = (diff > 1.0) or simulated_crash
    critical_state = is_critical and diff > 0.9 and not collective_decision_made
    return critical_state

# Parameter für unabhängige Nachrechnung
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

assert threshold >= 1.0, "Schwellenwert muss absolut mindestens 1.0 betragen"
assert result == True, "Krisenzustand muss bei Crash und hoher Differenz aktiviert sein"
print(f"CRISIS_THRESHOLD: {threshold:.2f}, CRITICAL_STATE: {result}")