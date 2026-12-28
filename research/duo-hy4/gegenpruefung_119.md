# Ares1 Gegenprüfung 119
## Prüfpunkte
- **Numerische Stabilität**: Die strikte Prüfung `workload == 1.0` ignoriert Float-Rundungsfehler (z.B. 1.0 + 1e-16), was zu unerwarteten Kollaps-Ereignissen führt und die Robustheit des Systems unterminiert.
- **Normenkonformität**: Die Projekt-Norm 'nur exakte Werte lösen Kollaps' ist physikalisch untragbar, da keine Berechnung im Mars-Umfeld absolut exakt sein kann. Toleranz ist notwendig.
- **Arbeitsteilung & Schnittstellen**: CRITICAL_LIMIT darf nicht strikt sein, wenn ALARM_ROT bereits eine Toleranzformel nutzt; die Unterscheidung muss auf physikalischer Bedeutung (Ressourcen vs. Rotation) basieren, nicht auf mathematischer Exaktheit.
- **Krisenmanagement**: Ein System, das Rundungsfehler als kritische Ressourcenerschöpfung interpretiert, ist in einer geschlossenen Kolonie instabil und gefährdet die Mission.
## Urteil
GEGENHYPOTHESE: Die strikte Logik für CRITICAL_LIMIT ist mathematisch inkonsistent und physikalisch falsch. Toleranz muss auch hier angewendet werden.