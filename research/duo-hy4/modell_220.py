import math

global_effective_tolerance = 0.85
active_compensation = False
simulated_crash = True

def check_critical_status():
    return simulated_crash and not active_compensation and global_effective_tolerance < 1

if __name__ == "__main__":
    assert check_critical_status() == True, "CRITICAL muss aktiv ausgelöst werden"
    print(f"Status: CRITICAL ({check_critical_status()}), Tolerance: {global_effective_tolerance}")