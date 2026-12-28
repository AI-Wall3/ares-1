import math

# Konstanten für Ares1-Sandbox (Neue Berechnung)
CRITICAL_THRESHOLD = -4.0
OPTIMAL_OUTPUT = 5.0
MAX_STABILITY_LIMIT = 1.0

def calculate_sf(p, r):
    """Berechnet die Auslastungsfaktor (sf) basierend auf Puffer und Ressource."""
    return abs(p + r)

def is_crisis_active(sf):
    """Prüft Krisenstatus gemäß Projekt-Norm: sf > 1.0 ist kritisch."""
    return sf > MAX_STABILITY_LIMIT

def is_max_utilization(sf):
    """Prüft Zustand maximaler Auslastung ohne Puffer (sf == 1.0)."""
    return abs(sf - 1.0) < 1e-6

def main():
    # Testfall 1: Optimaler Betrieb (P=-4.0, R=5.0 -> sf=1.0)
    p = CRITICAL_THRESHOLD
    r = OPTIMAL_OUTPUT
    sf = calculate_sf(p, r)
    crisis_state = is_crisis_active(sf)
    util_state = is_max_utilization(sf)
    
    # Validierung 1: sf muss genau 1.0 sein (maximale Auslastung)
    assert abs(sf - 1.0) < 1e-6, f"sf ist nicht optimal (erwartet 1.0, got {sf})"
    
    # Validierung 2: Keine Krise bei sf=1.0, aber Zustand maximaler Auslastung erkannt
    assert not crisis_state, "Krise sollte bei sf=1.0 nicht aktiv sein"
    assert util_state, "Zustand maximaler Auslastung (sf=1.0) muss erkannt werden, auch wenn keine Krise vorliegt"
    
    print(f"Testfall P={p}, R={r} -> sf={sf:.1f}, Krise: {crisis_state}, MaxUtil: {util_state}")

if __name__ == "__main__":
    main()
