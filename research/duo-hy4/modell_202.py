import math

def calculate_effective_tolerance(tolerance, uncertainty, safety_factor, resource_variance, negotiation_delay):
    return tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay)

def validate_critical_threshold(diff, eff_tol):
    status = "CRITICAL" if diff > eff_tol else "STABLE"
    return status

# Parameter gemäß Mars-Kolonie-Norm
TOL = 0.5
UNCERT = 0.1
SAFETY = 2.0
RES_VAR = 0.2
NEG_DELAY = 1.5
DIFF_TEST = 0.70

# Berechnung nach B's Korrektur
EFF_TOL = calculate_effective_tolerance(TOL, UNCERT, SAFETY, RES_VAR, NEG_DELAY)
RESULT = validate_critical_threshold(DIFF_TEST, EFF_TOL)

assert EFF_TOL > TOL, "Unsicherheitsfaktoren wurden korrekt addiert"
assert RESULT == "CRITICAL", f"Grenzwert überschritten: {DIFF_TEST} > {EFF_TOL}"
print(f"Effektive Toleranz: {EFF_TOL:.2f}, Status: {RESULT}")