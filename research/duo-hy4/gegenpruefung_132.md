# Ares1 Gegenprüfung 132
## Prüfpunkte
- **Normen**: Die Regel ignoriert die Projekt-Norm 'nur exakte Werte lösen Kollaps', da sie Ungenauigkeiten unter Toleranz akzeptiert.
- **Logik**: Die Bedingung `abs(r - req) <= tolerance` ist mathematisch inkonsistent mit dem Ziel der Exaktheit.
- **Ressourcen/Krisen**: Die Unterscheidung zwischen kritischen und nicht-kritischen Parametern im selben Zustand verletzt die Arbeitsteilung und Krisenresilienz.
- **Schnittstellen**: Die Formel ist nicht kompatibel mit den Anforderungen an ares1_labor_hy4.html und start_ares1.ps1.
## Urteil
GEGENHYPOTHESE: Die Logik in hypothese_132.md ist grundlegend falsch, da sie numerische Ungenauigkeiten zulässt, was für die Mars-Kolonie-Sandbox unzulässig ist. Es muss eine strikte Trennung zwischen exakten Werten (STABLE) und allen anderen Werten (CRITICAL bei kritischen Parametern) eingeführt werden.
## Korrektur
Die Regel muss exakte Übereinstimmung erzwingen, um Kollaps zu vermeiden.