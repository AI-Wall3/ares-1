# Ares1 Entwurf 220
## Ziel & Bereich
Korrektur der CRITICAL-Logik in `modell_220.py` zur Einhaltung der Mars-Kolonie-Norm der Arbeitsteilung. Die Krisenlage darf nur ausgelöst werden, wenn Ressourcen tatsächlich kritisch sind (Tolerance < 1) UND keine kollektive Kompensation stattfindet.
## Regel & Mechanik
Die Variable `global_effective_tolerance` wird global initialisiert und muss explizit als Bedingung geprüft werden. Der CRITICAL-Status ist nur gültig, wenn `simulated_crash` wahr ist, `active_compensation` falsch ist UND `global_effective_tolerance < 1`. Die Logik in `check_critical_status()` wird so angepasst, dass sie diese drei Bedingungen konjunktiv prüft.
## Test
Erstelle einen Testfall in `modell_220.py`, bei dem `simulated_crash=True`, `active_compensation=False` und `global_effective_tolerance=0.5`. Der Aufruf von `check_critical_status()` muss `True` zurückgeben, um die korrekte Auslösung unter kritischen Bedingungen ohne Kompensation zu validieren.