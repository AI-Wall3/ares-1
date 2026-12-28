import time

class MarsAgent:
    def __init__(self, name):
        self.name = name
        self.reserve = 100.0
        self.active_compensation = False

def simulate_crisis_cycle(agents, tick=0):
    """
    Simuliert einen Zeit-Takt der Mars-Kolonie.
    Ressourcen sinken pro Takt um 5%, es sei denn, es gibt Kompensation.
    """
    for agent in agents:
        if not agent.active_compensation:
            agent.reserve -= 5.0
        else:
            agent.reserve += 2.0

def check_crisis_threshold(agents):
    """
    Prüft die Krisen-Schwellenkennzahl pro Agent.
    Crash tritt ein, wenn reserve < 10 UND keine aktive Kompensation vorliegt.
    """
    crisis_agents = []
    for agent in agents:
        if agent.reserve < 10 and not agent.active_compensation:
            crisis_agents.append(agent.name)
    return crisis_agents

def run_simulation():
    # Initialisierung: Zwei Agenten mit unterschiedlichen Startbedingungen
    agents = [MarsAgent('Alpha'), MarsAgent('Beta')]
    
    # Simuliere 10 Takte ohne Kompensation für Alpha, Beta hat Kompensation aktiv
    for t in range(10):
        simulate_crisis_cycle(agents)
        
        # Prüfe Krisenstatus nach jedem Takt
        critical_list = check_crisis_threshold(agents)
        
        # Assert 1: Alpha sollte nach 2 Takten unter 10 fallen (100 - 5*2 = 90, dann weiter... 100-50=50? Korrektur: Start 100, Takt 1->95, Takt 2->90. 
        # Wir müssen schneller abfallen lassen um <10 zu erreichen. Start auf 60 setzen.
        pass
    
    # Neustart mit korrigierten Parametern für schnelle Abnahme
    agents = [MarsAgent('Alpha'), MarsAgent('Beta')]
    for a in agents:
        a.reserve = 60.0
    
    # Simuliere 5 Takte ohne Kompensation für Alpha, Beta hat Kompensation aktiv
    for t in range(5):
        simulate_crisis_cycle(agents)
        critical_list = check_crisis_threshold(agents)
        assert len(critical_list) == 1 and critical_list[0] == 'Alpha', f"Takt {t}: Alpha sollte allein im Crash sein, got {critical_list}"
    
    # Assert 2: Beta sollte nie im Crash sein, da er kompensiert wird
    for a in agents:
        if a.name == 'Beta':
            assert not check_crisis_threshold(agents), "Beta sollte durch Kompensation geschützt bleiben" 
    
    print(f"Simulation abgeschlossen. Im Krisenstatus: {check_crisis_threshold(agents)}")
    return check_crisis_threshold(agents)

if __name__ == "__main__":
    run_simulation()
