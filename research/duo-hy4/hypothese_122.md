# Ares1 Entwurf 122
## Ziel & Bereich
Sicherstellung der Konsistenz zwischen numerischer Stabilität und kritischen Grenzwerten in der Mars-Kolonie-Sandbox, um physikalische Rundungsfehler nicht als Systemkollaps zu interpretieren.

## Regel & Mechanik
CRITICAL_LIMIT wird ausschließlich durch strikte Gleichheitsprüfung (`workload == self.CRITICAL_LIMIT`) validiert, während ALARM_ROT eine Toleranzformel (`abs(workload - threshold) < 1e-9`) verwendet. Python-native Float-Vergleiche garantieren bereits die gewünschte Stabilität bei minimalen Fehlern.

## Test
Implementierung von `test_strict_critical.py`, die prüft, dass `1.0 + 1e-16` keinen Kollaps auslöst und nur exakte `1.0` dies tun, während ALARM_ROT weiterhin Toleranz zeigt.