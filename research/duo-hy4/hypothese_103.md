# Ares1 Entwurf 103
## Ziel & Bereich
Validierung numerischer Stabilität und eindeutiger Zustandsdefinition für die Mars-Kolonie-Sandbox Ares1 unter Projekt-Normen. Fokus auf korrekte Handhabung von Grenzwerten bei der Formel sf=(R+P)/4.0.
## Regel & Mechanik
ALARM_ROT löst sich nur aus, wenn sf < -2.5. CRITICAL_LIMIT löst sich explizit aus, wenn sf == -2.5 (mit Toleranz 1e-9). Beide Zustände dürfen nicht gleichzeitig aktiv sein. Negative P-Werte wirken als Subtraktion in der Formel.
## Test
Testfall 'Kollaps_Protokoll': R=0.0, P=-10.0 erwartet sf=-2.5, ALARM_ROT=False, CRITICAL_LIMIT=True.