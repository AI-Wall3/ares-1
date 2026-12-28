import math

# Ares1-Konstanten (Unabhängige Nachrechnung)
R = 5.0
CRITICAL_THRESHOLD = -5.0

def check_autonomous_crisis_v2(puffer):
    """Korrektur: Abdeckung von [-R, CRITICAL_THRESHOLD)"""
    # Korrektur der Logik basierend auf Schnittstellenrealität
    is_crisis = puffer >= -R and puffer < CRITICAL_THRESHOLD
    return is_crisis

# Testfälle zur Validierung
assert check_autonomous_crisis_v2(-3.0) == True, "Fehler: P=-3.0 sollte als Krise erkannt werden (>= -5 und < 0)"
assert check_autonomous_crisis_v2(-6.0) == False, "Fehler: P=-6.0 sollte NICHT als autonome Krise erkannt werden (< -R)"
assert check_autonomous_crisis_v2(0.0) == False, "Fehler: P=0.0 sollte NICHT als Krise erkannt werden (>= CRITICAL_THRESHOLD)"

print(f"Testfall 1 (P=-3.0): {'KRISE ERKANNT' if check_autonomous_crisis_v2(-3.0) else 'KEINE KRISE'}")
print(f"Testfall 2 (P=-6.0): {'KRISE ERKANNT' if check_autonomous_crisis_v2(-6.0) else 'KEINE KRISE'}")
print(f"Testfall 3 (P=0.0): {'KRISE ERKANNT' if check_autonomous_crisis_v2(0.0) else 'KEINE KRISE'}")