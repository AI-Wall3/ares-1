import math

# Ares1-Konstanten
R = 5.0
CRITICAL_THRESHOLD = -5.0

def check_autonomous_crisis(puffer):
    """Prüft autonome Krise basierend auf strikter Schnittstellenrealität."""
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

# Testfall: Puffer -4.0 (im Warnbereich [-R, CRITICAL_THRESHOLD))
puffer_test = -4.0
actions_test = [1.0] # Kleine Korrektur
result_puffer, result_crisis = simulate_resource_state(puffer_test, actions_test)
assert check_autonomous_crisis(result_puffer) == False, "Krise muss im Warnbereich nicht erkannt werden"
print(f"Testfall P={puffer_test}: Krisenstatus={result_crisis}, Ergebnis={result_puffer}")

# Testfall: Puffer -6.0 (unterhalb von -R)
puffer_test2 = -6.0
actions_test2 = [1.0]
result_puffer2, result_crisis2 = simulate_resource_state(puffer_test2, actions_test2)
assert check_autonomous_crisis(result_puffer2) == True, "Krise muss unterhalb von -R erkannt werden"
print(f"Testfall P={puffer_test2}: Krisenstatus={result_crisis2}, Ergebnis={result_puffer2}")