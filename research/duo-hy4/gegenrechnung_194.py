import math

def classify_state(r, diff, tolerance=0.4):
    if r < 0:
        return "OVERFLOW"
    if abs(diff) <= tolerance:
        return "STABLE"
    return "CRITICAL"

# Unabhängige Gegenrechnung mit expliziten Konstanten und Grenzwerttests
tolerance_const = 0.4
r_val = 10.0
diff_boundary = tolerance_const  # Exakter Grenzwert
diff_excess = tolerance_const + 0.0001  # Minimaler Überschuss

result_stable = classify_state(r_val, diff_boundary, tolerance_const)
result_critical = classify_state(r_val, diff_excess, tolerance_const)

assert result_stable == "STABLE", f"Grenzwertfall muss STABLE sein: {result_stable}"
assert result_critical == "CRITICAL", f"Minimaler Überschuss muss CRITICAL sein: {result_critical}"
print(f"Test (10.0, 0.4): {result_stable}, Test (10.0, 0.4001): {result_critical}")
