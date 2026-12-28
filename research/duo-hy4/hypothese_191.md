# Ares1 Entwurf 191
## Ziel & Bereich
Definition der kritischen Schwellenwerte für Ressourcenmanagement in der Mars-Kolonie-Sandbox Ares1 unter Berücksichtigung von Floating-Point-Stabilität und Arbeitslastverteilung.
## Regel & Mechanik
Prioritätslogik: OVERFLOW (r<0) > STABLE (abs(diff)<=tolerance) > CRITICAL. Toleranzkonstante T=0.4 definiert den exakten Grenzwert für Stabilität ohne Epsilon-Korrektur.
## Test
Testfall (10.0, 9.6): diff=0.4 muss STABLE sein, da abs(0.4) <= 0.4 mathematisch gilt; Implementierung in modell_191.py muss dies widerspruchsfrei umsetzen.