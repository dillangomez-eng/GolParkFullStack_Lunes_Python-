turnos = [
    { "id": 1, "cancha": "Cancha 1", "hora": "6:00 p. m.", "precio": 120000, "disponible": True },
    { "id": 2, "cancha": "Cancha 1", "hora": "7:00 p. m.", "precio": 150000, "disponible": False },
    { "id": 3, "cancha": "Cancha 1", "hora": "8:00 p. m.", "precio": 150000, "disponible": True },
    { "id": 4, "cancha": "Cancha 2", "hora": "6:00 p. m.", "precio": 110000, "disponible": True },
    { "id": 5, "cancha": "Cancha 2", "hora": "7:00 p. m.", "precio": 140000, "disponible": False },
    { "id": 6, "cancha": "Cancha 2", "hora": "9:00 p. m.", "precio": 140000, "disponible": True },
  ]


reservas = []


def buscar_turno(turno_id: int):
     for turno in turnos:
        if turno["id"] == turno_id:
            return turno
     
     return None
