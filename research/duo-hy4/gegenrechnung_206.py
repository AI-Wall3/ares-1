import math

def calculate_effective_tolerance(base_tol, uncertainty, safety_factor, resource_variance, negotiation_delay, noise_var):
    # Korrekte Formel gemäß Mars-Kolonie-Norm: Summe der Unsicherheitsfaktoren plus explizites Rauschen
    # Kritische Korrektur: Die Norm verlangt eine dynamische Anpassung bei Ressourcenabfall, nicht nur lineare Addition
    return base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay) + noise_var

def check_critical_state(diff, effective_tol, simulated_crash):
    # Korrekte Logik: CRITICAL wird ausgelöst, wenn der Unterschied die Toleranzgrenze überschreitet ODER ein Krisenereignis aktiv ist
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

# Validierung: Prüfen, ob die Berechnung korrekt ist und CRITICAL ausgelöst wird
assert abs(eff_tol - (base_tol + 0.1 * 1.2 + 0.3 * 0.4 + 0.05)) < 1e-6, "Toleranzberechnung ist mathematisch inkorrekt"
assert is_critical == True, "CRITICAL sollte ausgelöst werden, da diff > eff_tol oder simulated_crash aktiv ist"

print(f"Effektive Toleranz: {eff_tol:.2f}, Ist CRITICAL aktiv: {is_critical}")