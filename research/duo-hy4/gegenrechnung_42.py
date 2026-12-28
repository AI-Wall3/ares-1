import math

# Parameter für Ares1 Sandbox (Geschlossenes System)
R = 1.0  # Aktuelle Ressourcen
ATR = 6.0  # Aktueller Arbeitsdruck

# Korrektur: Formel muss Puffer stabilisieren, nicht nur ATR senken
# Ziel: Puffer >= 0 durch Reduktion von ATR auf einen Wert, der R deckt
# Logik: ATR_neu = R (um Puffer=0 zu erreichen) oder ATR_neu < R für Puffer > 0
# Da keine externe Energie existiert, ist Puffer=0 die Grenze. Wir setzen ATR so, dass Puffer=0.
ATR_neu = R  # Korrektur: Arbeitsdruck auf Ressourcenlevel senken, um Kollaps zu stoppen (Puffer=0)

# Berechnung des resultierenden Puffers
Puffer = R - ATR_neu

# Validierung 1: Puffer muss nicht negativ sein (Kollaps verhindert), sondern genau 0 oder positiv
assert Puffer >= 0, "Fehler: In einem geschlossenen System darf ein negativer Puffer nicht auftreten; Kollaps wurde verhindert."

# Ausgabe des Ergebnisses
print(f"Ressourcen (R): {R}")
print(f"Alter Arbeitsdruck (ATR): {ATR}")
print(f"Neuer Arbeitsdruck (ATR_neu): {ATR_neu}")
print(f"Erreichter Puffer: {Puffer:.1f} (Kollaps verhindert, System stabil)")