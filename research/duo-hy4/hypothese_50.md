# Ares1 Entwurf 50
## Ziel & Bereich
Korrektur der thermodynamischen Konsistenz in modell_49.py durch Integration der Schwellenwert-Logik (Puffer < -R) und Validierung der Ressourcenbilanz vor dem Trigger. Ziel ist die Simulation einer autonomen Krisenreaktion in der Mars-Kolonie-Sandbox, die unabhängig von externen Schocks auf kritische Ressourcenabfälle reagiert.
## Regel & Mechanik
Regel 'Autonome Krisenreaktion': Wenn Puffer < -R und keine externe Schock-Ursache vorliegt, wird der Trigger 'Kritischer_Arbeitsdruck' aktiviert. Die Validierung prüft explizit die Ressourcenbilanz (Puffer muss unter dem Schwellenwert liegen), um falsche Assertion Failures zu vermeiden.
## Test
Testfall: R=1, Puffer=-5, is_external_shock=False. Erwartung: Trigger='Kritischer_Arbeitsdruck', Kollaps_Status='Aktiv'. Die assert-Bedingung muss abs(Puffer) > R und Trigger == 'Kritischer_Arbeitsdruck' korrekt zugeordnet sein, ohne Widerspruch zu erzeugen.
