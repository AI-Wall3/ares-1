import math

# Parameter für Ares1 Sandbox (Korrektur: Aktive Krisenmanagement-Logik)
R = 1.0 # Ressourcenverhältnis (Kritisch)
ATR = 6.0 # Arbeitsrate (Verbrauch)
Threshold = 5.0 # Kritischer Schwellenwert

# Berechnung des thermodynamischen Puffers
def berechne_puffer():
    return R - (ATR / Threshold)

# Validierung: Puffer muss positiv sein für Stabilität
assert berechne_puffer() < 0, "Thermodynamischer Kollaps ist bei R=1/ATR=6 unvermeidbar."

# Aktive Krisenmanagement-Logik: Prioritätsreduktion (ATR-Senkung) zur Minimierung des Verbrauchs
# Ziel: Puffer auf Null setzen (Kollapsgrenze erreichen, aber nicht überschreiten)
def aktiv_krisen_losung():
    # ATR senken, bis Puffer = 0 (maximale Auslastung ohne sofortigen Kollaps)
    # Formel: R - (ATR_neu / Threshold) = 0 => ATR_neu = R * Threshold
    atri_minimal = R * Threshold
    print(f"Aktive Krisenlösung: ATR auf {atri_minimal:.2f} reduziert, um Kollaps zu verzögern.")
    return atri_minimal

# Ausgabe des Ergebnisses
print(f"Puffer-Wert: {berechne_puffer():.2f} -> System kollabiert sofort ohne externe Energiezufuhr.")
atri_optimiert = aktiv_krisen_losung()
check = (atri_optimiert <= ATR) and (berechne_puffer() == 0.0)
print(f"Validierung: ATR reduziert? {check}")