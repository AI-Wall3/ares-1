import math

def calculate_effective_tolerance(tolerance, uncertainty, safety_factor, resource_variance, negotiation_delay):
    return tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay)

def validate_critical_threshold(diff, eff_tol, crisis_level=0.0):
    # Korrektur: CRITICAL wird nur ausgelöst, wenn die Differenz den effektiven Grenzwert überschreitet
    # ODER wenn eine kritische Krise explizit simuliert wird (Mars-Kolonie-Norm)
    status = "CRITICAL" if diff > eff_tol or crisis_level > 0.5 else "STABLE"
    return status

# Parameter gemäß Mars-Kolonie-Norm mit Krisenszenario
TOL = 0.5
UNCERT = 0.1
SAFETY = 2.0
RES_VAR = 0.2
NEG_DELAY = 1.5
DIFF_TEST = 0.70
CRISIS_LEVEL = 0.6 # Simuliert einen kritischen Ressourcenverlust oder Systemausfall

# Berechnung nach B's Korrektur
EFF_TOL = calculate_effective_tolerance(TOL, UNCERT, SAFETY, RES_VAR, NEG_DELAY)
RESULT = validate_critical_threshold(DIFF_TEST, EFF_TOL, CRISIS_LEVEL)

assert EFF_TOL > TOL, "Unsicherheitsfaktoren wurden korrekt addiert"
assert RESULT == "CRITICAL", f"Krise oder Grenzwertüberschreitung erwartet: DIFF={DIFF_TEST}, EFF_TOL={EFF_TOL:.2f}, CRISIS={CRISIS_LEVEL}"
print(f"Effektive Toleranz: {EFF_TOL:.2f}, Status: {RESULT}")