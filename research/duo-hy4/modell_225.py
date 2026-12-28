import math

def calculate_effective_tolerance():
    global global_effective_tolerance
    active_agents = [1.0, 0.8, 0.9]  # Beispielwerte für aktive Agenten
    compensation_rates = [0.5, 0.4, 0.6]  # Kompensationsraten
    reserves = [100, 80, 90]  # Reservestand pro Agent
    global_effective_tolerance = sum(r + (c * r) for r, c in zip(reserves, compensation_rates))
    return global_effective_tolerance

def evaluate_critical_status():
    effective_tolerance = calculate_effective_tolerance()
    current_reserves = [10, 5, 8]  # Aktueller Stand
    active_compensation_active = True  # Status der Kompensation
    
    if not active_compensation_active:
        return "CRITICAL"
    
    for i in range(len(current_reserves)):
        agent_tolerance = current_reserves[i] + (compensation_rates[i] * current_reserves[i])
        if agent_tolerance < effective_tolerance:
            return "CRITICAL"
    
    return "STABLE"

assert calculate_effective_tolerance() > 0, "Effective Tolerance muss positiv sein."
result = evaluate_critical_status()
print(f"Status: {result}, Effective Tolerance: {calculate_effective_tolerance():.2f}")