import math

def calculate_effective_tolerance(tolerance, uncertainty, safety_factor, resource_variance, negotiation_delay):
    return tolerance + (uncertainty * safety_factor) + (resource_variance * negotiation_delay)

def validate_ares1_stability(diff, effective_tolerance):
    status = "CRITICAL" if diff > effective_tolerance else "STABLE"
    return status

# Parameter gemäß Ares1-Norm und B-Korrektur
TOLERANCE = 0.4
UNCERTAINTY = 0.15
SAFETY_FACTOR = 2.0
RESOURCE_VARIANCE = 0.05
NEGOTIATION_DELAY = 0.1

effective_tolerance = calculate_effective_tolerance(TOLERANCE, UNCERTAINTY, SAFETY_FACTOR, RESOURCE_VARIANCE, NEGOTIATION_DELAY)
print(f"Effektive Toleranz: {effective_tolerance:.2f}")

# Testfall: diff=0.4 sollte STABLE bleiben (0.4 < 0.55)
diff = 0.4
status = validate_ares1_stability(diff, effective_tolerance)
assert status == "STABLE", f"Fehler: Diff {diff} sollte bei eff_tol {effective_tolerance:.2f} STABLE sein, nicht {status}"
print(f"Status für diff={diff}: {status}")

# Testfall 2: diff=0.56 sollte CRITICAL werden (0.56 > 0.55)
diff_critical = 0.56
status_critical = validate_ares1_stability(diff_critical, effective_tolerance)
assert status_critical == "CRITICAL", f"Fehler: Diff {diff_critical} sollte bei eff_tol {effective_tolerance:.2f} CRITICAL sein, nicht {status_critical}"
print(f"Status für diff={diff_critical}: {status_critical}")

print("Validierung abgeschlossen.")