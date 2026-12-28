import math

def calculate_effective_tolerance(tolerance, uncertainty, safety_factor, resource_variance, negotiation_delay, noise_model_variance):
    # Korrektur: Rauschmodell wird additiv integriert, um Floating-Point-Kollaps zu vermeiden
    return tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_model_variance

def check_critical_state(diff, effective_tolerance, crisis_active):
    # Korrektur: CRITICAL wird aktiviert, wenn Krise aktiv IST ODER Differenz die Toleranz überschreitet
    is_critical = crisis_active or diff > effective_tolerance
    return is_critical

# Parameter Definition (Mars-Kolonie-Norm)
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

# Validierung 1: Formelberechnung prüfen
assert abs(effective_tolerance - (base_tolerance + uncertainty * safety_factor + resource_variance * negotiation_delay + noise_model_variance)) < 1e-6, "Formelberechnung fehlerhaft"

# Validierung 2: Logik der Krisenaktivierung prüfen (Korrektur von A)
assert check_critical_state(diff_test, effective_tolerance, crisis_active) == True, "CRITICAL-Zustand sollte aktiv sein, da Krise simuliert ist und diff nicht eff_tol überschreitet"

print("Alle Validierungen bestanden.")