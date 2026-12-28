import math

# Ares1-Konstanten (nach B-Korrektur)
R = 5.0
CRITICAL_THRESHOLD = -5.0

def check_autonomous_crisis(puffer):
    """Prüft autonome Krise basierend auf [-R, CRITICAL_THRESHOLD)."""
    return puffer >= -R and puffer < CRITICAL_THRESHOLD

def run_simulation():
    # Testfall: Puffer = -3.0 (im kritischen Bereich)
    puffer_test = -3.0
    crisis_detected = check_autonomous_crisis(puffer_test)
    
    # Testfall: Puffer = -6.0 (unterer Grenzbereich, sollte NICHT Krise sein laut B)
    puffer_critical = -6.0
    crisis_detected_critical = check_autonomous_crisis(puffer_critical)
    
    print(f"Test P={puffer_test}: Krisen erkannt? {crisis_detected}")
    print(f"Test P={puffer_critical}: Krisen erkannt? {crisis_detected_critical}")

if __name__ == "__main__":
    run_simulation()
    assert check_autonomous_crisis(-3.0) == True, "Krise bei -3.0 muss erkannt werden"
    assert check_autonomous_crisis(-6.0) == False, "Krise bei -6.0 (unter -R) muss NICHT erkannt werden"
    print("Simulation abgeschlossen: Logik konsistent mit Schnittstellenrealität.")