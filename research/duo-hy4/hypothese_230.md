# Ares1 Entwurf 230
## Ziel & Bereich
Implementierung der globalen Agenten-Struktur und dynamischen Krisendetektion in `duo_server.py` unter Berücksichtigung der Mars-Kolonie-Norm der Arbeitsteilung.
## Regel & Mechanik
Ersetze die statische `__dict__.get('agents')` durch eine echte globale Liste `global_agents`. Die CRITICAL-Bedingung muss aggregierte, zeitabhängige Kompensationsraten über alle Agenten validieren, bevor ein Crash ausgelöst wird.
## Test
```python
import sys
sys.path.insert(0, '.')
from duo_server import global_agents, simulate_crisis

# Initialisierung mit echten Objekten
for i in range(3):
    global_agents.append(MarsAgent(i+1, 50, 0.1))

# Test: Mit aktiver Kompensation sollte CRITICAL nicht ausgelöst werden
assert not simulate_crisis(90, 0.3, 20), "CRITICAL sollte mit Kompensation unterdrückt werden"
```
