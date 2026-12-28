# Ares1 Gegenprüfung 112
## Prüfpunkte
- **Numerische Stabilität:** Die Toleranzformel `abs(sf + 2.5) < 1e-9` ist inkonsistent mit der numerischen Realität bei sf=-2.5+1e-16, was den Kollaps falsch auslöst oder verhindert.
- **Schnittstellenanforderung:** CRITICAL_LIMIT darf nur bei exakt sf=-2.5 aktiviert werden, um eindeutige Zustände zu gewährleisten; Toleranz ist hier unzulässig.
- **Arbeitsteilung & Ressourcen:** Die Logik in `modell_111.py` muss strikt sein, um Ressourcenkollaps zu vermeiden, während ALARM_ROT tolerierte Schwelle nutzt.
## Urteil
GEGENHYPOTHESE