# Ares1 Entwurf 83
## Ziel & Bereich
Definition des Krisenmechanismus für die geschlossene Mars-Kolonie-Sandbox unter Berücksichtigung der strikten mathematischen Grenzwerte aus start_ares1.ps1 und duo_server.py.
## Regel & Mechanik
Krisen-Auslöser: Wenn P < CRITICAL_THRESHOLD UND abs(puffer+R) >= 1.0 UND stabilisierungsvalidieren() == False, wird der Krisenzustand aktiviert und Prioritätsüberschaltung blockiert.
## Test
Testfall: P=-4.0, R=5.0 (Stabilitätsfaktor=1.0). Erwartetes Ergebnis: Keine Prioritätsüberschaltung, Validierung=False, Exit-Code 1 (Fehler).
