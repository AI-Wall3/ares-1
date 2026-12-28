import math

global_effective_tolerance = 0.5
active_compensation = False
res_diff = 0.8
simulated_crash = True

def run_validation():
    global active_compensation, res_diff, global_effective_tolerance
    if res_diff > global_effective_tolerance and not active_compensation:
        return "CRITICAL"
    else:
        return "STABLE"

assert run_validation() == "CRITICAL", "Krise ausgelöst bei fehlender Kompensation"
print(f"Status: {run_validation()}, Tolerance: {global_effective_tolerance}")