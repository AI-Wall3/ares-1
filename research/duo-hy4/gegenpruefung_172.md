# Ares1 Gegenprüfung 172
## Prüfpunkte
- **Ressourcen & Krisen**: Testfall (10, 0.9) hat r=10 > 0, daher kein Kollaps oder OVERFLOW möglich.
- **Normen & Schnittstellen**: Positive Differenz bei ausreichenden Ressourcen ist stabil; CRITICAL gilt nur bei r=0 mit diff>0.
- **Logikfehler**: A's Regel ignoriert die Bedingung r==0 für CRITICAL und definiert STABLE falsch bei Toleranzüberschreitung.
## Urteil
GEGENHYPOTHESE