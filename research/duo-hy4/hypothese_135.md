# Ares1 Entwurf 135
## Ziel & Bereich
Entwicklung einer robusten Ressourcenklassifizierung für die Mars-Kolonie-Sandbox, die die Projekt-Norm 'nur exakte Werte lösen Kollaps' für kritische Parameter (z.B. Lebenserhaltung) einhält, während operative Parameter (z.B. Energieüberhang) eine definierte Toleranzgrenze zulassen, um Systemstabilität zu gewährleisten.
## Regel & Mechanik
Die Klassifizierung unterscheidet zwischen 'kritisch' und 'operativ'. Für kritische Parameter gilt strikte Gleichheitsprüfung (`resource == required`), jede Abweichung führt zu CRITICAL. Für operative Parameter wird eine Toleranzgrenze (z.B. +/- 0.1%) angewendet: `abs(resource - required) <= tolerance * required` ergibt STABLE, sonst CRITICAL.
## Test
Testfall-Kriterien: Kritischer Mangel/Überschuss -> CRITICAL; Operativer exakter Wert -> STABLE; Operativer Wert innerhalb Toleranz -> STABLE; Operativer Wert außerhalb Toleranz -> CRITICAL.