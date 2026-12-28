import math

class Agent:
    def __init__(self, reserve):
        self.reserve = reserve
        self.active_compensation = False
        self.assigned_task = None
    
    def tick(self, work_done=False):
        # Dynamische Abnahme: Nur wenn keine Arbeit geleistet wird
        if not work_done:
            self.reserve -= 1
        return self.reserve > 0
    
    def assign_compensation(self, target_agent):
        """Aktiviert Kompensation für Ziel-Agenten"""
        self.active_compensation = True
        # Simuliert: +2 Reserve pro Tick für den Ziel (nicht implementiert hier, aber Logik vorhanden)
        return True

def simulate_ares1():
    agents = [Agent(20), Agent(15)]
    time_steps = 10
    crash_detected = False
    
    for t in range(time_steps):
        # Simuliere Arbeitsteilung: Agent 1 arbeitet, Agent 2 kompensiert (oder umgekehrt)
        # Szenario: Fehlende Kompensation -> Crash
        agent_1_works = True
        agent_2_works = False
        
        for agent in agents:
            work_done = agent.assigned_task == "work"
            if not work_done:
                agent.tick(work_done=work_done)
            else:
                # Arbeit geleistet -> Reserve bleibt konstant (oder steigt minimal)
                pass 
        
        # Prüfen: Mindestens ein Agent hat Reserve < 10 und keine aktive Kompensation
        for agent in agents:
            if agent.reserve < 10 and not agent.active_compensation:
                return f"Krisen-Schwellenkennzahl erfüllt bei t={t}: {agent.reserve} <= 10"
        
        # Prüfen: Ist jemand in Gefahr ohne Kompensation?
        for agent in agents:
            if agent.reserve < 15 and not agent.active_compensation:
                crash_detected = True
                break
        
        if crash_detected:
            break
    
    return "Kein Krisenzustand erreicht."

simulate_ares1()
assert simulate_ares1().startswith("Krisen")
print(simulate_ares1())