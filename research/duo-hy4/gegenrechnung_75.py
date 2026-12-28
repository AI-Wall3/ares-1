import math

# Ares1-Konstanten (unabhängig von Modell)
R = 5.0
CRITICAL_THRESHOLD = -5.0

def check_autonomous_crisis(puffer):
    """Prüft autonome Krise strikt unter -R gemäß Schnittstellenrealität."""
    return puffer < -R

def simulate_resource_state(puffer_start, actions):
    """Simuliert Ressourcenveränderung und Krisenerkennung."""
    current_puffer = puffer_start
    crisis_detected = False
    for action in actions:
        current_puffer += action
        if check_autonomous_crisis(current_puffer):
            crisis_detected = True
    return current_puffer, crisis_detected

# Testfall 1: Puffer -6.0 (unterhalb von -R) -> Sollte Krise sein
puffer_test1 = -6.0
actions_test1 = [1.0]
result_puffer1, result_crisis1 = simulate_resource_state(puffer_test1, actions_test1)
assert check_autonomous_crisis(result_puffer1) == True, "Krise muss unterhalb von -R erkannt werden"
print(f"Testfall 1 P={puffer_test1}: Krisenstatus={result_crisis1}, Ergebnis={result_puffer1}")

# Testfall 2: Puffer -4.0 (im Warnbereich [-R, CRITICAL_THRESHOLD)) -> Sollte KEINE Krise sein
puffer_test2 = -4.0
actions_test2 = [1.0]
result_puffer2, result_crisis2 = simulate_resource_state(puffer_test2, actions_test2)
assert check_autonomous_crisis(result_puffer2) == False, "Krise muss im Warnbereich nicht erkannt werden"
print(f"Testfall 2 P={puffer_test2}: Krisenstatus={result_crisis2}, Ergebnis={result_puffer2}")