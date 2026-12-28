import math

def init_system():
    global_effective_tolerance = 0.95
    active_compensation_rate = 0.1
    resources = 100
    global_active_compensation = False

def calculate_critical_threshold():
    # Korrektur: Dynamische Berechnung basierend auf aktiver Kompensation
    effective_tolerance = global_effective_tolerance * (1 - active_compensation_rate)
    return effective_tolerance

def simulate_ares1():
    init_system()
    threshold = calculate_critical_threshold()
    crash_triggered = False
    
    # Szenario: Ressourcen kritisch (<20) aber Kompensation aktiv
    resources = 15
    global_active_compensation = True
    
    # Korrektur der Logik: Crash nur wenn Stand kritisch UND keine funktionierende Kompensation
    if resources < 20 and not global_active_compensation:
        crash_triggered = True
    
    assert threshold > 0, "Toleranz muss positiv sein"
    assert crash_triggered == False, "CRITICAL darf nicht ausgelöst werden, wenn aktive Kompensation vorhanden ist" 
    print(f"Toleranz: {threshold:.2f}, Crash ausgelöst: {crash_triggered}")

simulate_ares1()
