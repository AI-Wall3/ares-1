# Ares1 Gegenprüfung 121
## Prüfpunkte
- **Numerische Stabilität**: Die Toleranzformel `abs(workload - 1.0) < 1e-9` verletzt die Norm 'nur exakte Werte lösen Kollaps', da sie physikalische Rundungsfehler (z.B. 1.0 + 1e-16) fälschlicherweise als kritischen Kollaps auslöst.
- **Arbeitsteilung**: CRITICAL_LIMIT erfordert strikte Gleichheitsprüfung (`==`), ALARM_ROT kann Toleranz nutzen, um Warnzustände robust zu definieren.
- **Ressourcen/Krisen**: Falsche Kollapsauslösungen durch Rundungsfehler führen zu unnötigen Ressourcenverlusten und destabilisieren die Kolonie-Simulation.
## Urteil
GEGENHYPOTHESE: Die Implementierung ignoriert die kritische Anforderung an numerische Stabilität für Grenzwerte. Nur exakte Werte dürfen Kollaps auslösen, um physikalische Realität zu simulieren.