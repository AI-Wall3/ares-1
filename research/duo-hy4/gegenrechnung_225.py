import math

def calculate_effective_tolerance():
    global global_effective_tolerance
    active_agents = [1.0, 0.8, 0.9]
    compensation_rates = [0.5, 0.4, 0.6]  # Globale Kompensationsraten
    reserves = [100, 80, 90]
    global_effective_tolerance = sum(r + (c * r) for r, c in zip(reserves, compensation_rates))
    return global_effective_tolerance

def evaluate_critical_status():
    # Globale Werte laden statt lokaler Definitionen
    effective_tolerance = calculate_effective_tolerance()
    current_reserves = [10, 5, 8]
    active_compensation_active = True  # Status der Kompensation
    
    # Prüfen, ob aktive Kompensation vorliegt und ob der bereinigte Stand stabil ist
    if not active_compensation_active:
        return "CRITICAL"
    
    stable = True
    for i in range(len(current_reserves)):
        agent_tolerance = current_reserves[i] + (compensation_rates[i] * current_reserves[i])
        # Nur wenn der individuelle Stand unter der effektiven Toleranz liegt, ist es kritisch
        if agent_tolerance < effective_tolerance:
            stable = False
            break
    
    return "CRITICAL" if not stable else "STABLE"

assert calculate_effective_tolerance() > 0, "Effective Tolerance muss positiv sein."
result = evaluate_critical_status()
print(f"Status: {result}, Effective Tolerance: {calculate_effective_tolerance():.2f}")
