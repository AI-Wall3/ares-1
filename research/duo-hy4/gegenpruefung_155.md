# Ares1 Gegenprüfung 155
## Prüfpunkte
1. **Normkonformität**: Die Projekt-Norm 'nur exakte Werte' impliziert, dass Abweichungen bei r=0 kritisch sind, unabhängig vom Vorzeichen der Differenz (positiv oder negativ). Ihre Logik ignoriert den Fall r=0, diff>0.
2. **Schnittstelle start_ares1.ps1**: Die PowerShell-Schnittstelle erwartet eine strikte Trennung zwischen OVERFLOW (negative Ressourcen), COLLAPSE (Nullressourcen mit negativer Abweichung) und CRITICAL (positive Abweichungen oder Toleranzüberschreitung).
3. **Ressourcen-Bilanz**: Der Testfall r=-1 muss zwingend als OVERFLOW klassifiziert werden, da negative Ressourcen immer den Systemkollaps auslösen, unabhängig von der Differenz.
4. **Arbeitsteilung & Krisen**: Die Unterscheidung zwischen OVERFLOW und COLLAPSE ist entscheidend für die Arbeitsteilung in der Mars-Kolonie-Sandbox; eine falsche Klassifizierung führt zu ineffizienter Ressourcennutzung oder unnötigen Systemabstürzen.
## Urteil
KORREKTUR: Ihre Hypothese ignoriert den Fall r=0 mit diff>0 und vermischt die Logik für OVERFLOW und COLLAPSE. Die Korrektur erfordert eine strikte Trennung der Zustände basierend auf dem Vorzeichen von r und diff.