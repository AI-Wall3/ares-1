import math

def check_ares1_state_v2(puffer, R):
    # Korrigierte Regel: Einheitliche Reaktion für alle puffer < 0
    if puffer < -R:
        return "KOLLAPS"
    elif puffer >= -R and puffer < 0:
        return "AUTONOME_KRISE"
    else:
        return "STABIL"

# Szenario 1: puffer = -3.0, R = 5.0 (Bereich [-R, 0))
R = 5.0
puffer_test = -3.0
result_v2 = check_ares1_state_v2(puffer_test, R)
assert result_v2 == "AUTONOME_KRISE", f"Fehler: Erwartete AUTONOME_KRISE, got {result_v2}"
print(f"Szenario 1: Puffer={puffer_test}, R={R} -> Status: {result_v2}")

# Szenario 2: puffer = -6.0, R = 5.0 (Bereich < -R)
puffer_test_2 = -6.0
result_v2_2 = check_ares1_state_v2(puffer_test_2, R)
assert result_v2_2 == "KOLLAPS", f"Fehler: Erwartete KOLLAPS, got {result_v2_2}"
print(f"Szenario 2: Puffer={puffer_test_2}, R={R} -> Status: {result_v2_2}")

# Szenario 3: puffer = -0.5, R = 5.0 (Bereiche [-R, 0))
puffer_test_3 = -0.5
result_v2_3 = check_ares1_state_v2(puffer_test_3, R)
assert result_v2_3 == "AUTONOME_KRISE", f"Fehler: Erwartete AUTONOME_KRISE, got {result_v2_3}"
print(f"Szenario 3: Puffer={puffer_test_3}, R={R} -> Status: {result_v2_3}")
