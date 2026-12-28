import math

# Ares1 Modell 49 - Thermodynamische Konsistenz & Krisenreaktion
R = 1.0
Puffer = -5.0
is_external_shock = False
Kollaps_Status = "Aktiv"

# Regel: Kritischer Arbeitsdruck (Puffer < 0 und (Puffer < -R oder Schock))
if Puffer < 0 and (Puffer < -R or is_external_shock):
    Trigger = "Kritischer_Arbeitsdruck"
elif Puffer >= 0:
    Trigger = "Normal"
else:
    Trigger = "Fehlerhafte Logik"

# Validierung: Ressourcenbilanz muss vor Trigger geprüft sein
assert abs(Puffer) > R, "Puffer liegt nicht unter kritischem Schwellenwert -R"
assert Trigger == "Kritischer_Arbeitsdruck", "Trigger wurde bei Puffer=-5 und Schock=False falsch gesetzt"

print(f"Status: {Kollaps_Status}, Trigger: {Trigger}, Ursache: Negativer Puffer ohne Schock")