import math

# Ares1 Gegenrechnung 49 - Thermodynamische Konsistenz & Krisenreaktion
R = 1.0
Puffer = -5.0
is_external_shock = False
Kollaps_Status = "Aktiv"

# Korrektur: Trigger löst sich bei Puffer < -R unabhängig von Schock aus, wenn interne Ursache vorliegt
if Puffer < -R:
    Trigger = "Kritischer_Arbeitsdruck"
elif Puffer >= 0:
    Trigger = "Normal"
else:
    Trigger = "Fehlerhafte Logik"

# Validierung: Ressourcenbilanz muss vor Trigger geprüft sein (Puffer MÜSSTE unter -R liegen, um Trigger auszulösen)
assert abs(Puffer) > R, f"Puffer ({Puffer}) liegt NICHT unter kritischem Schwellenwert (-{R}), Trigger sollte 'Normal' sein"
assert Trigger == "Kritischer_Arbeitsdruck", f"Trigger wurde bei Puffer={Puffer} und Schock=False falsch gesetzt (Erwartung: Kritischer, Realität: {Trigger})"

print(f"Status: {Kollaps_Status}, Trigger: {Trigger}, Ursache: Negativer Puffer ohne Schock")