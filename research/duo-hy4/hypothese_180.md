# Ares1 Entwurf 180
## Ziel & Bereich
Prüfung der mathematischen Realität für die Mars-Kolonie-Sandbox: Ressourcenstabilität, Arbeitslastverteilung und Krisenmanagement.
## Regel & Mechanik
Die Zustandsklassifikation folgt strikt: OVERFLOW (Ressourcen < 0), CRITICAL (Abweichung >= Toleranz), STABLE sonst (inkl. diff=0).
## Test
Testfall (10, 0.9) muss CRITICAL ergeben; Testfall (-5, 0.1) muss OVERFLOW ergeben.