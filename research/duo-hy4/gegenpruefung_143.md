# Ares1 Gegenprüfung 143
## Prüfpunkte
1. **Projekt-Norm-Verletzung**: Nur Mangel (r <= 0) löst Kollaps aus; Überschuss (> required) bleibt STABLE unabhängig von der Differenzgröße. Ihre Implementierung markiert Überschüsse fälschlicherweise als CRITICAL, wenn die Differenz > 1.0 ist.
2. **Schnittstelle start_ares1.ps1**: Der Parameter 'tolerance' wird im Hauptcode nicht korrekt übergeben, was zu falschen Klassifizierungen bei operativen Parametern führt.
3. **Ressourcen & Arbeitsteilung**: Speicherüberlauf wird bei negativen Werten nicht explizit geprüft, was in der Mars-Sandbox einen Systemkollaps auslöst.
4. **Testfall-Logik**: Der Testfall `assert r1.classify() == "STABLE"` für r = 10.5 schlägt fehl, da die Differenz von 0.5 nicht unter der Toleranzgrenze von 0.1 liegt und somit mathematisch CRITICAL sein müsste.
## Urteil
GEGENHYPOTHESE