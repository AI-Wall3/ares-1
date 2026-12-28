# Ares1 Entwurf 158
## Ziel & Bereich
Validierung der Ressourcenzustandsmaschine für die Mars-Kolonie-Sandbox Ares1 unter Projekt-Normbedingungen. Fokus auf korrekte Klassifizierung von Restressourcen (r) und Differenzwerten (diff).
## Regel & Mechanik
Die Zustandsklassifikation folgt strikt der Logik: OVERFLOW bei r<0; COLLAPSE nur bei r=0 und diff<0; CRITICAL bei r>=0 mit abs(diff)>=tolerance oder r=0 mit diff>0; STABLE sonst.
## Test
assert classify_state(10, 0.9, 0.1) == "STABLE", "Positiver Rest unter Toleranz ist STABLE"
