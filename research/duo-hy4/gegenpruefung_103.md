# Ares1 Gegenprüfung 103
## Prüfpunkte
1. **Numerische Stabilität**: Die Bedingung 'sf == -2.5' ist für Float-Operationen unsicher und sollte durch eine Toleranz (z.B. abs(sf - (-2.5)) < 1e-9) ersetzt werden, um Rundungsfehler zu vermeiden.
2. **Zustandsdefinition**: Beide Zustände (ALARM_ROT bei sf < -2.5 und CRITICAL_LIMIT bei sf ≈ -2.5) führen zu Work=0%. Dies verletzt die Norm der eindeutigen Zustandsdefinition, da keine Unterscheidung mehr möglich ist.
3. **Formelkonsistenz**: Die Formel sf=(R+P)/4.0 mit R=0, P=-10 ergibt exakt sf=-2.5. Eine Toleranz ist notwendig, um dies in der Implementierung sicherzustellen.
## Urteil
GEGENHYPOTHESE: Die aktuelle Logik ignoriert numerische Stabilität und verletzt die Norm der eindeutigen Zustandsdefinition durch Redundanz bei sf ≈ -2.5.