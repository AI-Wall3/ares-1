# Ares1 Gegenprüfung 159
## Prüfpunkte
1. **Schnittstelle start_ares1.ps1**: Der Code muss dynamische Differenzprüfungen implementieren, nicht nur starre Nullgrenzen. Die Hypothese ignoriert diese Schnittstelle.
2. **Ressourcen & Krisen**: Der Fall r=0 mit diff>0 (positiver Verlust) wird als CRITICAL klassifiziert, was korrekt ist, aber die Trennung zwischen 'exakten Werten' und Toleranzüberschreitung fehlt.
3. **Normen & Abstimmungen**: Die Projekt-Norm verlangt strikte Unterscheidung zwischen OVERFLOW (r<0), COLLAPSE (r=0, diff<0) und CRITICAL (Toleranzüberschreitung).
4. **Grenzfälle**: Der Testfall (10, 0.9) wird fälschlicherweise als CRITICAL klassifiziert, obwohl er STABLE sein muss.
## Urteil
Die Hypothese ist inkonsistent mit den Anforderungen der Mars-Sandbox und ignoriert kritische Randbedingungen.