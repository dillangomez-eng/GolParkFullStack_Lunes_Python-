import { useState } from "react";
import Encabezado from "./components/Encabezado.jsx";
import PiePagina from "./components/PiePagina.jsx";
import ListaTurnos from "./components/ListaTurnos.jsx";
import MisReservas from "./components/ListaReservas.jsx";
import FormularioReserva from "./components/FormularioReserva.jsx";
import { turnos as turnosIniciales } from "./data/turnos.js";

function App() {
  const [listaTurnos, setListaTurnos] = useState(turnosIniciales);
  const [idElegido, setIdElegido] = useState(null);
  const [reservas, setReservas] = useState([]);

  const turnoElegido = listaTurnos.find((turno) => turno.id === idElegido);

  function confirmarReserva({ equipo, celular }) {
    if (!turnoElegido) return false;

 
    setListaTurnos(
      listaTurnos.map((turno) =>
        turno.id === idElegido ? { ...turno, ocupado: true } : turno
      )
    );

   
    const nuevaReserva = {
      id: reservas.length + 1,
      turno_id: turnoElegido.id,
      equipo,
      celular,
      cancha: turnoElegido.cancha,
      hora: turnoElegido.hora,
    };
    setReservas([...reservas, nuevaReserva]);

   
    return true;
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Encabezado />
      <main className="mx-auto max-w-5xl space-y-6 p-6">
        <section>
          <h2 className="mb-4 text-xl font-bold">Canchas</h2>
          <ListaTurnos turnos={listaTurnos} onReservar={setIdElegido} />
        </section>

        {turnoElegido && (
          <FormularioReserva
            onReservar={confirmarReserva}
            deshabilitado={turnoElegido.ocupado}
          />
        )}

        <MisReservas reservas={reservas} />
      </main>
      <PiePagina />
    </div>
  );
}

export default App;
