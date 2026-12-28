import math

def calculate_crisis_score(diff, uncertainty, resource_variance, simulated_crash, collective_decision_made):
    noise_var = 0.1
    safety_factor = 1.5
    negotiation_delay = 0.2
    base_tol = 0.3
    
    effective_tolerance = base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var
    crisis_threshold = max(1.0, effective_tolerance)
    
    critical_state = (diff > crisis_threshold) and simulated_crash and not collective_decision_made
    return crisis_threshold, critical_state

def run_simulation():
    diff = 0.85
    uncertainty = 0.4
    resource_variance = 0.6
    simulated_crash = True
    collective_decision_made = False
    
    threshold, is_critical = calculate_crisis_score(diff, uncertainty, resource_variance, simulated_crash, collective_decision_made)
    
    assert abs(threshold - 1.0) < 0.01, "Schwellenwert muss mindestens 1.0 sein"
    assert is_critical == True, "Krisenzustand muss bei Simulated_Crash und fehlender Abstimmung aktiviert werden"
    
    print(f"Crisis Threshold: {threshold:.2f}, Critical State: {is_critical}")

run_simulation()
