import math

global_effective_tolerance = 0.85
active_compensation = False
simulated_crash = True
compensation_rate = 0.9

# Korrektur: Tolerance wird dynamisch basierend auf Kompensationsrate berechnet
# Norm: CRITICAL nur wenn Ressourcen kritisch UND keine effektive Kompensation stattfindet
def calculate_effective_tolerance():
    # Wenn Kompensation aktiv ist, reduziert sich der effektive Verbrauch
    return global_effective_tolerance * (1 - compensation_rate)

def check_critical_status_v2():
    current_tolerance = calculate_effective_tolerance()
    # Korrektur: Prüfe Tolerance < 1 UND simulierten Crash UND keine aktive Kompensation
    # Die aktuelle Implementierung ignoriert die dynamische Berechnung und die Kompensationsprüfung
    return simulated_crash and not active_compensation and current_tolerance < 1

if __name__ == "__main__":
    # Testfall 1: Crash ohne Kompensation -> CRITICAL
    assert check_critical_status_v2() == True, "CRITICAL muss bei Crash ohne Kompensation ausgelöst werden"
    print(f"Status: CRITICAL ({check_critical_status_v2()}), Tolerance: {calculate_effective_tolerance()}")
    
    # Testfall 2: Crash mit hoher Kompensation -> KEIN CRITICAL (Tolerance > 1 oder >= 1)
    active_compensation = True
    assert check_critical_status_v2() == False, "CRITICAL darf bei aktiver Kompensation nicht ausgelöst werden"
    print(f"Status: NORMAL ({check_critical_status_v2()}), Tolerance: {calculate_effective_tolerance()}")