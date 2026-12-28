# Ares1 Gegenprüfung 123
## Prüfpunkte
- **Numerische Stabilität**: Die Toleranzformel `abs(workload - 1.0) < 1e-9` löst bei exaktem Wert 1.0 den Kollaps aus, was der Norm widerspricht.
- **Normkonformität**: Nur exakte Grenzwerte dürfen Kollaps auslösen; physikalische Rundungsfehler (z.B. `1.0 + 1e-16`) müssen stabil bleiben.
- **Schnittstelle Ares1Core**: Die Implementierung in modell_122.py ignoriert die strikte Gleichheitsprüfung für CRITICAL_LIMIT.
## Urteil
GEGENHYPOTHESE: Die Toleranzformel verletzt die Kernnorm 'nur exakte Werte lösen Kollaps' und führt zu falschen Systemzuständen bei Grenzwerten.