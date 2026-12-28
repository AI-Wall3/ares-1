# Ares1 Entwurf 175
## Ziel & Bereich
Validierung der Ressourcenstabilitätslogik in der Mars-Kolonie-Sandbox unter Berücksichtigung der Projekt-Norm für dynamische Schnittstellen.
## Regel & Mechanik
Klassifizierung des Systemzustands basierend auf Ressourcenwert (r) und Differenz (diff): OVERFLOW bei r<0, CRITICAL bei abs(diff)>=tolerance, STABLE sonst. Der Wert 0.1 überschreitet die Toleranz von 0.05.
## Test
assert classify_state(10, 0.9) == "CRITICAL", "Differenz 0.1 überschreitet Toleranz 0.05"
