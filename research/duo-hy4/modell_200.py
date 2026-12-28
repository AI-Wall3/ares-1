import math

def calculate_effective_tolerance(tolerance, uncertainty, safety_factor=1.5):
    return tolerance + (uncertainty * safety_factor)

def check_resource_status(current_value, target_value, effective_tolerance):
    diff = abs(current_value - target_value)
    status = 'CRITICAL' if diff >= effective_tolerance else 'STABLE'
    return status

# Parameter nach B-Korrektur
TOLERANCE = 0.4
UNCERTAINTY = 0.1
SAFETY_FACTOR = 1.5
TARGET = 10.0
CURRENT = 9.6

# Berechnung und Validierung
effective_tolerance = calculate_effective_tolerance(TOLERANCE, UNCERTAINTY, SAFETY_FACTOR)
status = check_resource_status(CURRENT, TARGET, effective_tolerance)

assert abs(effective_tolerance - (TOLERANCE + (UNCERTAINTY * SAFETY_FACTOR))) < 1e-9, "Formelberechnung fehlerhaft"
assert status == 'CRITICAL', f"Grenzwertfall nicht erkannt: diff={abs(CURRENT-TARGET)}, eff_tol={effective_tolerance}"

print(f"Effective Tolerance: {effective_tolerance:.2f}")
print(f"Status (9.6 vs 10.0): {status}")