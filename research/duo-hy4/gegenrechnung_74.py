import math

# Ares1-Konstanten (Korrektur basierend auf Schnittstellenrealität)
R = 5.0
CRITICAL_THRESHOLD = -5.0

def check_autonomous_crisis_v2(puffer):
    """Korrektur: Nur bei puffer < -R wird eine autonome Krise erkannt.
    Dies entspricht der strikten Schnittstellenrealität von start_ares1.ps1 und duo_server.py.
    Der Bereich [-R, CRITICAL_THRESHOLD) ist kein Krisenbereich, sondern ein Warnbereich.
    """
    return puffer < -R

def run_simulation():
    # Testfall 1: Puffer = -3.0 (im Bereich [-R, CRITICAL_THRESHOLD))
    # Laut Schnittstellenrealität: NICHT Krise (nur bei < -R)
    puffer_test = -3.0
    crisis_detected = check_autonomous_crisis_v2(puffer_test)
    
    # Testfall 2: Puffer = -6.0 (unter -R)
    # Laut Schnittstellenrealität: KRISE
    puffer_critical = -6.0
    crisis_detected_critical = check_autonomous_crisis_v2(puffer_critical)
    
    print(f"Test P={puffer_test}: Krisen erkannt? {crisis_detected}")
    print(f"Test P={puffer_critical}: Krisen erkannt? {crisis_detected_critical}")

if __name__ == "__main__":
    run_simulation()
    # Assertion basierend auf der korrigierten Logik
    assert check_autonomous_crisis_v2(-3.0) == False, "Bei -3.0 (>= -R) muss KEINE Krise erkannt werden"
    assert check_autonomous_crisis_v2(-6.0) == True, "Bei -6.0 (< -R) MUSS eine Krise erkannt werden"
    print("Simulation abgeschlossen: Logik konsistent mit Schnittstellenrealität.")