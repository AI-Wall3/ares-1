import math

def test_schnittstelle():
    R = 5.0
    puffer = -3.0
    
    # A's Modell: [-R, 0) für Autonome_Krise
    is_autonome_krise_A = puffer >= -R and puffer < 0
    
    # B's Schnittstellenrealität (PowerShell/Server): strikt < -R
    is_krise_server = puffer < -R
    
    print(f"P={puffer}, R={R}")
    print(f"A's Autonome_Krise: {is_autonome_krise_A}")
    print(f"Server-Krise-Erkennung (strikt < -R): {is_krise_server}")
    
    # Test der Diskrepanz
    assert is_autonome_krise_A == True, "A erkennt Krise"
    assert is_krise_server == False, "Server erkennt NICHT die Krise (SPLITTER)"
    
    print("ZUSTANDSSPLITTER BESTÄTIGT: A sagt KRISE, Server ignoriert es.")
