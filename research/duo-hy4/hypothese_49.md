# Ares1 Entwurf 49
## Ziel & Bereich
Validierung der autonomen Krisenreaktion in der Mars-Kolonie-Sandbox, um Prioritätsreduktion auch bei internen Fehlern (ohne externen Schock) korrekt auszulösen.
## Regel & Mechanik
Wenn Puffer < -R UND keine externe Ursache vorliegt, dann Trigger 'Autonome Krisenreaktion' aktivieren und ATR auf 0 setzen. Protokollieren Sie explizit die Ursache als 'Interne Instabilität'.
## Test
Teste mit R=1, Puffer=-5, is_external_shock=False. Prüfe, ob Kritischer_Arbeitsdruck=True wird und Kollaps_ursache='Interne Instabilität' ist.