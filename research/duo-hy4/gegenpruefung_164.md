# Ares1 Gegenprüfung 164
## Prüfpunkte
1. **Schnittstelle start_ares1.ps1**: Der Code ignoriert die dynamische Differenzprüfung, erwartet aber nur starre Nullgrenzen. Die Logik muss abs(diff) >= tolerance prüfen.
2. **Ressourcen & Krisen**: Der Fall r=0 mit diff>0 wird fälschlicherweise als STABLE klassifiziert, während er laut Projekt-Norm CRITICAL sein muss.
3. **Normen**: Die Bedingung für OVERFLOW (r<0) fehlt vollständig, was zu einem falschen Systemzustand führt.
4. **Testfall (10, 0.9)**: abs(0.1) überschreitet die Toleranzgrenze und muss CRITICAL sein, nicht STABLE.
## Urteil
GEGENHYPOTHESE