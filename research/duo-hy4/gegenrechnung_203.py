import math

def calculate_effective_tolerance(base_tol, uncertainty, safety_factor, resource_variance, negotiation_delay):
    return base_tol + (uncertainty * safety_factor) + (resource_variance * negotiation_delay)

def check_critical_state(diff, eff_tol, crisis_level, has_crisis_event, critical_threshold):
    is_stable = diff <= eff_tol and not (crisis_level > 0.5 and has_crisis_event)
    return not is_stable

# Parameter gemäß Mars-Kolonie-Norm und B's Korrektur
BASE_TOL = 0.70
UNCERTAINTY = 0.10
SAFETY_FACTOR = 2.0
RESOURCE_VARIANCE = 0.05
NEGOTIATION_DELAY = 0.10
DIFF_TEST = 0.85
CRISIS_LEVEL = 0.60
HAS_CRISIS_EVENT = True
CRITICAL_THRESHOLD = 0.70 # Kritische Schwelle für Ressourcenverfügbarkeit

eff_tol = calculate_effective_tolerance(BASE_TOL, UNCERTAINTY, SAFETY_FACTOR, RESOURCE_VARIANCE, NEGOTIATION_DELAY)
print(f"Effektive Toleranz: {eff_tol:.2f}")
result = check_critical_state(DIFF_TEST, eff_tol, CRISIS_LEVEL, HAS_CRISIS_EVENT, CRITICAL_THRESHOLD)
assert result == True, "CRITICAL sollte bei diff > eff_tol oder aktiver Krise ausgelöst werden"
print(f"Zustand: {'CRITICAL' if result else 'STABLE'}")