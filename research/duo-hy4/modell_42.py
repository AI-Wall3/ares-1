import math

# Parameter für Ares1 Sandbox (Geschlossenes System)
R = 1.0  # Aktuelle Ressourcen
ATR = 6.0  # Aktueller Arbeitsdruck

# Regel: Kritischer Arbeitsdruck zur Minimierung des Verbrauchs
# Reduziert ATR, wenn Puffer negativ wäre, ohne Heilung zu suggerieren
ATR_neu = max(0, R - (ATR * 0.5))

# Berechnung des resultierenden Puffers
Puffer = R - ATR_neu

# Validierung: Puffer muss negativ sein, da keine externe Energiezufuhr existiert
assert Puffer < 0, "Fehler: In einem geschlossenen System ist ein negativer Puffer unmöglich zu heilen."

# Ausgabe des Ergebnisses
print(f"Ressourcen (R): {R}")
print(f"Alter Arbeitsdruck (ATR): {ATR}")
print(f"Neuer Arbeitsdruck (ATR_neu): {ATR_neu}")
print(f"Erreichter Puffer: {Puffer:.1f} (Kollaps bestätigt, keine Heilung möglich)")