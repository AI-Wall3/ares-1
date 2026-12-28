import math
TOLERANCE = 0.4

def classify_state(r, diff):
    if r < 0:
        return "OVERFLOW"
    elif abs(diff) <= TOLERANCE:
        return "STABLE"
    else:
        return "CRITICAL"

# Testfall (10.0, 9.6) -> diff=0.4, erwartet STABLE
diff = 10.0 - 9.6
state = classify_state(10.0, diff)
assert state == "STABLE", f"Fehler: Erwartete STABLE, erhielt {state}"
print(f"Testfall (10.0, 9.6): diff={diff}, Status={state}")
# Testfall r<0
state2 = classify_state(-5.0, 0.0)
assert state2 == "OVERFLOW", f"Fehler: Erwartete OVERFLOW, erhielt {state2}"
print(f"Testfall (-5.0, 0.0): Status={state2}")