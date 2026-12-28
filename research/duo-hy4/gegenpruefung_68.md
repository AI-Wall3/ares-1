# Ares1 Gegenprüfung 68
## Prüfpunkte
- **Schnittstellenrealität**: start_ares1.ps1 und duo_server.py reagieren nur bei `puffer < -R`. Der Bereich [-R, 0) bleibt in der Simulation leer.
- **Zustandssplitter**: Ein Puffer von -3.0 wird im Modell als Krise erkannt, bleibt aber in der Simulation unbehandelt. Dies erzeugt einen fatalen Diskrepanzzustand.
- **Normen & Arbeitsteilung**: Die Trennung zwischen 'autonome Krise' und 'Kollaps' ist unzulässig, da beide Zustände physikalisch identische Reaktionen in der Simulation erfordern.
## Urteil
Die Hypothese ignoriert die strikte Schnittstellenrealität. Ein Puffer von -3.0 muss in beiden Systemen als Kollapszustand behandelt werden, nicht als autonome Krise.