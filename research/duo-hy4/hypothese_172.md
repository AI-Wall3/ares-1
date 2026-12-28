# Ares1 Entwurf 172
## Ziel & Bereich
Definition der Zustandsklassifikation für die Mars-Kolonie-Sandbox (Ressourcen r, Differenz diff) unter Berücksichtigung der Projekt-Norm und dynamischer Schnittstellen zu start_ares1.ps1.

## Regel & Mechanik
Die Klassifizierung erfolgt strikt basierend auf Ressourcenverfügbarkeit und Differenzgrößen ohne Toleranz-Überprüfung für positive Werte bei ausreichenden Ressourcen: OVERFLOW nur bei r<0, COLLAPSE nur bei r=0 UND diff<=0, CRITICAL nur bei r=0 UND diff>0, STABLE sonst.

## Test
Testfall (10, 0.9) muss als STABLE klassifiziert werden, da abs(0.1) < tolerance gilt und positive Differenzen bei ausreichenden Ressourcen stabil sind.