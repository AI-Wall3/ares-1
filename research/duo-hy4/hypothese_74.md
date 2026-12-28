# Ares1 Entwurf 74
## Ziel & Bereich
Validierung der autonomen Krisenerkennung in der Mars-Kolonie-Sandbox unter Berücksichtigung der strikten Schnittstellenrealität von start_ares1.ps1 und duo_server.py.
## Regel & Mechanik
Die Logik `is_autonome_krise = puffer < -R` wird eingefügt, um den Zustandssplitter bei Pufferwerten unterhalb der unteren Grenze (-R) korrekt zu behandeln, ohne die physikalische Realität zu ignorieren.
## Test
Testfall: Puffer=-6.0 (bei R=5.0) -> Erwartung: KRISE ERKANNT (True), da -6.0 < -5.0 erfüllt ist.