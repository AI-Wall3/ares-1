import math

tolerance = 0.4

def classify_state(r, diff):
    if r < 0:
        return "OVERFLOW"
    elif diff == 0 or abs(diff) <= tolerance:
        return "STABLE"
    else:
        return "CRITICAL"

state1 = classify_state(10.0, 0.4)
assert state1 == "STABLE", f"Testfall (10.0, 0.4) muss STABLE sein, aber ist {state1}"
state2 = classify_state(-5.0, 0.1)
assert state2 == "OVERFLOW", f"Testfall (-5.0, 0.1) muss OVERFLOW sein, aber ist {state2}"
print(f"State1: {state1}, State2: {state2}")