import math

def validate_mars_tolerance(value_a, value_b, tolerance=0.4, uncertainty=0.01):
    diff = abs(value_a - value_b)
    effective_tolerance = tolerance + uncertainty
    
    # CRITICAL nur bei striktem Überschreiten des effektiven Schwellenwerts
    status = "CRITICAL" if diff > effective_tolerance else "STABLE"
    return status, diff, effective_tolerance

# Szenario: Grenzwertfall unter Rauschen (diff=0.402 vs eff_tol=0.41)
val_a, val_b = 10.0, 9.598
tol, unc = 0.4, 0.01
status, diff, eff_tol = validate_mars_tolerance(val_a, val_b, tol, unc)

assert status == "STABLE", f"Diff {diff} sollte STABLE sein (<= {eff_tol})"
assert abs(diff - eff_tol) < 0.05, "Prüfung der effektiven Toleranzgrenze"