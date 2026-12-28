import math

tolerance = 0.4

def classify_state(r, diff):
    if r < 0:
        return "OVERFLOW"
    elif diff == 0 or abs(diff) <= tolerance:
        return "STABLE"
    else:
        return "CRITICAL"

# Testfall 1: Grenzwertfall (exakter Toleranzwert)
state1 = classify_state(10.0, 0.4)
assert state1 == "STABLE", f"Testfall (10.0, 0.4) muss STABLE sein, aber ist {state1}"

# Testfall 2: Über Toleranzgrenze (CRITICAL)
state2 = classify_state(10.0, 0.5)
assert state2 == "CRITICAL", f"Testfall (10.0, 0.5) muss CRITICAL sein, aber ist {state2}"

# Testfall 3: Unter Toleranzgrenze (STABLE)
state3 = classify_state(10.0, 0.39)
assert state3 == "STABLE", f"Testfall (10.0, 0.39) muss STABLE sein, aber ist {state3}"

print(f"State1: {state1}, State2: {state2}, State3: {state3}")