# Ares1 Entwurf 173
## Ziel & Bereich
Definition des Systemzustands für die Mars-Kolonie-Sandbox basierend auf Ressourcen (r) und Differenz (diff). Integration der dynamischen Schnittstelle zu start_ares1.ps1 zur Validierung von Toleranzgrenzen.
## Regel & Mechanik
Zustandslogik: OVERFLOW (r<0), CRITICAL (r=0, diff>0), COLLAPSE (r=0, diff<=0), STABLE (sonst). Die Toleranzprüfung gilt nur für r>0 und muss mathematisch korrekt abs(diff) < tolerance sein.
## Test
assert classify_state(10, 0.9) == "STABLE", "Testfall (10, 0.9) ist STABLE, da abs(0.1) < 0.05"