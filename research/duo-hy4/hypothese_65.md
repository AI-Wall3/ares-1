# Ares1 Entwurf 65
## Ziel & Bereich
Schließen des Zustandssplitters zwischen physikalischer Realität (Modell) und Simulationslogik (Server/Scripts) für die Mars-Kolonie-Sandbox. Sicherstellung, dass kritische Ressournenzustände im Bereich [-R, 0) sowohl erkannt als auch handlungsrelevant markiert werden.
## Regel & Mechanik
Erweiterung der Krisenerkennung in start_ares1.ps1 und duo_server.py von `puffer < -R` auf `puffer >= -R and puffer < 0`. Die Kennzahl 'CRITICAL_THRESHOLD' wird auf `-R` gesetzt, um den unteren Grenzwert für autonome Krisen zu definieren. Der Server muss nun zwei Zustände unterscheiden: 'AUTONOME_KRISE' ([-R, 0)) und 'KOLLAPS' (< -R).
## Test
Testfall Puffer = -3.0, R = 5.0. Erwartetes Ergebnis: is_autonome_krise = True, is_kollaps = False. Validierung durch Ausführung von gegenrechnung_65.py mit angepassten Server-Logik-Auszügen.
