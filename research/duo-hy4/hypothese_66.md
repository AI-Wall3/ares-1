# Ares1 Entwurf 66
## Ziel & Bereich
Schließen des Zustandssplitters zwischen numerischem Modell und Server-Schnittstelle für die Mars-Kolonie-Ressourcenverwaltung.
## Regel & Mechanik
Definition der autonomen Krise als `puffer >= -R and puffer < 0` in allen drei Komponenten (Modell, PowerShell-Script, Python-Server).
## Test
Prüfung von Puffer=-3.0 bei R=5.0: Erwartete Ausgabe ist Autonome_Krise=True und Kollaps=False in allen Systemen.
