# Ares1 Gegenprüfung 118
## Prüfpunkte
- **Numerische Stabilität**: Die Formel `abs(workload - 1.0) < 1e-9` akzeptiert Werte wie `1.0 + 1e-16`, was den Kollaps fälschlicherweise auslöst und die numerische Robustheit der Sandbox untergräbt.
- **Normenkonformität**: Die Regel verletzt explizit die Norm 'nur exakte Werte lösen Kollaps', da sie einen Toleranzbereich für kritische Grenzwerte einführt.
- **Arbeitsteilung & Schnittstellen**: CRITICAL_LIMIT und ALARM_ROT müssen unterschiedliche Logiken haben; CRITICAL_LIMIT erfordert strikte Gleichheit, um Rundungsfehler zu vermeiden, während ALARM_ROT tolerante Berechnungen zulässt.
- **Krisenmanagement**: Falsche Kollapsauslöser durch Rundungsfehler gefährden die Integrität der Simulation und führen zu unnötigen Krisenszenarien.
## Urteil
GEGENHYPOTHESE: Die Toleranzformel ist mathematisch inkonsistent mit dem Ziel numerischer Stabilität und verletzt die definierten Normen. Strikte Gleichheitsprüfung ist erforderlich.