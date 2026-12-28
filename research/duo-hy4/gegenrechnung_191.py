import math

# Explizite Definition der Toleranzkonstante gemäß Ares1-Normen
TOLERANCE = 0.4

def classify_state(r, diff):
    # Priorität: OVERFLOW bei r < 0 (Ressourcenkollaps)
    if r < 0:
        return "OVERFLOW"
    # Norm: STABLE wenn absolute Differenz <= Toleranz (inklusive Grenzwert)
    elif abs(diff) <= TOLERANCE:
        return "STABLE"
    # Sonst CRITICAL
    else:
        return "CRITICAL"

# Testfall 1: Grenzwertfall (10.0, 9.6) -> diff=0.4, erwartet STABLE
r1 = 10.0
diff1 = r1 - 9.6
state1 = classify_state(r1, diff1)
assert state1 == "STABLE", f"Fehler: Erwartete STABLE, erhielt {state1}"
print(f"Testfall (10.0, 9.6): diff={diff1}, Status={state1}")

# Testfall 2: Über Toleranz -> CRITICAL
r2 = 10.0
diff2 = r2 - 9.5 # diff = 0.5 > 0.4
state2 = classify_state(r2, diff2)
assert state2 == "CRITICAL", f"Fehler: Erwartete CRITICAL, erhielt {state2}"
print(f"Testfall (10.0, 9.5): diff={diff2}, Status={state2}")

# Testfall 3: Unter Toleranz -> STABLE
r3 = 10.0
diff3 = r3 - 9.7 # diff = 0.3 <= 0.4
state3 = classify_state(r3, diff3)
assert state3 == "STABLE", f"Fehler: Erwartete STABLE, erhielt {state3}"
print(f"Testfall (10.0, 9.7): diff={diff3}, Status={state3}")

# Testfall 4: OVERFLOW bei r < 0
r4 = -5.0
diff4 = 0.0
state4 = classify_state(r4, diff4)
assert state4 == "OVERFLOW", f"Fehler: Erwartete OVERFLOW, erhielt {state4}"
print(f"Testfall (-5.0, 0.0): Status={state4}")
