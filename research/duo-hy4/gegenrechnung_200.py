import math

def calculate_effective_tolerance(tolerance, uncertainty, safety_factor=1.5):
    return tolerance + (uncertainty * safety_factor)

def check_resource_status(current_value, target_value, effective_tolerance):
    diff = abs(current_value - target_value)
    # KORREKTUR: Nur bei striktem Überschreiten wird CRITICAL ausgelöst
    status = 'CRITICAL' if diff > effective_tolerance else 'STABLE'
    return status

# Szenario A: Exakter Grenzwertfall (diff=0.4, eff_tol=0.55) -> MÜSSE STABLE sein
TARGET_A = 10.0
CURRENT_A = 9.6
eff_tol_A = calculate_effective_tolerance(0.4, 0.1, 1.5)
status_A = check_resource_status(CURRENT_A, TARGET_A, eff_tol_A)
assert status_A == 'STABLE', f"Szenario A Fehlschlag: diff={abs(CURRENT_A-TARGET_A)}, eff_tol={eff_tol_A}, erwartet STABLE"

# Szenario B: Kritischer Überschreitungsfall (diff=0.56, eff_tol=0.55) -> MÜSSE CRITICAL sein
TARGET_B = 10.0
CURRENT_B = 9.44
eff_tol_B = calculate_effective_tolerance(0.4, 0.1, 1.5)
status_B = check_resource_status(CURRENT_B, TARGET_B, eff_tol_B)
assert status_B == 'CRITICAL', f"Szenario B Fehlschlag: diff={abs(CURRENT_B-TARGET_B)}, eff_tol={eff_tol_B}, erwartet CRITICAL"

print(f"Szenario A (9.6 vs 10.0): {status_A}")
print(f"Szenario B (9.44 vs 10.0): {status_B}")