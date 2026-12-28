import math

# Konstanten für Ares1-Sandbox
CRITICAL_THRESHOLD = -4.0
OPTIMAL_OUTPUT = 5.0

def calculate_sf(p, r):
    """Berechnet die Auslastungsfaktor (sf) basierend auf Puffer und Ressource."""
    return abs(p + r)

def is_crisis_active(sf):
    """Prüft Krisenstatus gemäß Projekt-Norm: sf > 1.0 ist kritisch."""
    return sf > 1.0

def main():
    # Testfall: P=-4.0, R=5.0 (Optimaler Betrieb)
    p = CRITICAL_THRESHOLD
    r = OPTIMAL_OUTPUT
    sf = calculate_sf(p, r)
    
    # Validierung 1: sf muss genau 1.0 sein
    assert abs(sf - 1.0) < 1e-6, f"sf ist nicht optimal (erwartet 1.0, got {sf})"
    
    # Validierung 2: Krisenmechanik (sf > 1.0 blockiert Aktivierung)
    crisis_state = is_crisis_active(sf)
    assert not crisis_state, "Krise sollte bei sf=1.0 nicht aktiv sein"
    
    print(f"Testfall P={p}, R={r} -> sf={sf:.1f}, Krise: {crisis_state}")

if __name__ == "__main__":
    main()