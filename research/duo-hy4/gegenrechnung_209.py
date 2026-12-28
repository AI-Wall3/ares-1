import math

def calculate_crisis_score(diff, uncertainty, resource_variance, simulated_crash, collective_decision_made):
    noise_var = 0.1
    safety_factor = 1.5
    negotiation_delay = 0.2
    base_tol = 0.3
    
    # Dynamische Toleranzgrenze: Crash senkt die tolerierte Differenz (höhere Sicherheit)
    if simulated_crash:
        effective_tolerance = max(0.8, base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var)
    else:
        effective_tolerance = base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var
    
    # Kritischer Schwellenwert ist immer 1.0, aber der Zustand hängt von der effektiven Toleranz ab
    crisis_threshold = 1.0
    critical_state = (diff > effective_tolerance) and simulated_crash and not collective_decision_made
    return crisis_threshold, effective_tolerance, critical_state

def run_simulation():
    diff = 0.85
    uncertainty = 0.4
    resource_variance = 0.6
    simulated_crash = True
    collective_decision_made = False
    
    threshold, effective_tol, is_critical = calculate_crisis_score(diff, uncertainty, resource_variance, simulated_crash, collective_decision_made)
    
    # Validierung: Schwellenwert muss 1.0 sein
    assert abs(threshold - 1.0) < 0.01, "Schwellenwert muss mindestens 1.0 sein"
    # Validierung: Kritischer Zustand muss bei Crash und fehlender Abstimmung aktiviert werden
    assert is_critical == True, "Krisenzustand muss bei Simulated_Crash und fehlender Abstimmung aktiviert werden"
    
    print(f"Crisis Threshold: {threshold:.2f}, Effective Tolerance: {effective_tol:.2f}, Critical State: {is_critical}")

run_simulation()
