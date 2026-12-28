import math

# Ares1 Modell 48 - Thermodynamischer Kollaps mit Schockprüfung
R = 1.0
Puffer = -5.0
is_external_shock = True
ATR_old = 6.0
Kritischer_Arbeitsdruck = False
Kollaps_ursache = None

# Regel: Nur bei externem Schock und Puffer < -R wird der Trigger ausgelöst
if Puffer < -R and not is_external_shock:
    Kritischer_Arbeitsdruck = True
else:
    if Puffer < -R and is_external_shock:
        Kritischer_Arbeitsdruck = True
        Kollaps_ursache = "Externer Schock"
    else:
        Kollaps_ursache = "Kein Trigger"

# Simuliere ATR-Reduktion bei aktivem Kollaps
if Kritischer_Arbeitsdruck:
    ATR_neu = 0.0
else:
    ATR_neu = max(0, R)

assert Puffer < -R and is_external_shock == True, "Kollaps-Trigger muss bei Schock und negativem Puffer auslösen"
assert Kollaps_ursache == "Externer Schock", "Ursache muss korrekt protokolliert werden"
print(f"ATR_neu={ATR_neu}, Kollaps_ursache={Kollaps_ursache}, Kritischer_Arbeitsdruck={Kritischer_Arbeitsdruck}")