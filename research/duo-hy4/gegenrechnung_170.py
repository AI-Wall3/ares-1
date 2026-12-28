import math

def classify_state(r, diff, tolerance=0.05):
    if r < 0:
        return "OVERFLOW"
    elif r == 0 and diff > 0:
        return "CRITICAL"
    elif r == 0 and diff <= 0:
        return "COLLAPSE"
    else:
        return "STABLE"

# Testfall 1: Ressourcen=10, Differenz=0.1 (abs(0.1)=0.1 >= tolerance) -> B sagt STABLE, A sagt CRITICAL
# Nach B's Korrektur ist r>0 und diff>0 -> STABLE
r = 10
diff = 0.1
state = classify_state(r, diff)
assert state == "STABLE", f"Testfall (10, 0.9) muss STABLE sein, nicht {state}"
print(f"Ressourcen: {r}, Differenz: {diff}, Status: {state}")

# Testfall 2: Ressourcen=0, Differenz=0.1 -> CRITICAL
r = 0
diff = 0.1
state = classify_state(r, diff)
assert state == "CRITICAL", f"Testfall (0, 0.9) muss CRITICAL sein, nicht {state}"
print(f"Ressourcen: {r}, Differenz: {diff}, Status: {state}")

# Testfall 3: Ressourcen=-5 -> OVERFLOW
r = -5
diff = 0.1
state = classify_state(r, diff)
assert state == "OVERFLOW", f"Testfall (-5, 0.9) muss OVERFLOW sein, nicht {state}"
print(f"Ressourcen: {r}, Differenz: {diff}, Status: {state}")