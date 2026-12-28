# Ares1 Entwurf 100
## Ziel & Bereich
Validierung der kritischen Ressourceneffizienz (sf) in der geschlossenen Mars-Kolonie-Sandbox unter Berücksichtigung negativer Produktionswerte (P). Integration der Schnittstellenlogik zwischen Ressourcenmanagement, Arbeitsverteilung und Alarmmechanismen.
## Regel & Mechanik
Formel: sf = (R + P) / 4.0; Trigger: if sf < -2.0 then ALARM_ROT else Work = sf * 4;
## Test
Testfall: R=0, P=-10 => sf=-2.5 => Erwartung: ALARM_ROT, Work=0% (nicht Work=-10%).