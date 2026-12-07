import { useState } from "react";
import { validarReserva } from "../utils/validaciones.js";


function FormularioReserva({ onReservar, deshabilitado = false }) {
  const [equipo, setEquipo] = useState("");
  const [celular, setCelular] = useState("");
  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState("");

  async function enviar(evento) {
    evento.preventDefault();
    setMensaje("");

    const encontrados = validarReserva({ equipo, celular });
    setErrores(encontrados);

    if (Object.keys(encontrados).length > 0) {
      return;
    }

    const exito = await onReservar({ equipo, celular });

    if (exito) {
      setMensaje("¡Turno reservado!");
      setEquipo("");
      setCelular("");
    }
  }

  return (
    <form onSubmit={enviar} noValidate className="rounded-lg border border-slate-200 bg-white p-4">
      <h2 className="mb-2 text-xl font-bold">Reserva tu turno</h2>
      {mensaje && <p className="mb-2 font-bold text-green-700">{mensaje}</p>}

      <label className="mb-1 block font-bold">
        Nombre del equipo
        <input
          type="text"
          value={equipo}
          onChange={(evento) => setEquipo(evento.target.value)}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-normal"
        />
      </label>
      {errores.equipo && <p className="mt-1 text-sm text-red-600">{errores.equipo}</p>}

      <label className="mt-4 mb-1 block font-bold">
        Celular
        <input
          type="tel"
          value={celular}
          onChange={(evento) => setCelular(evento.target.value)}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-normal"
        />
      </label>
      {errores.celular && <p className="mt-1 text-sm text-red-600">{errores.celular}</p>}

      <button
        type="submit"
        disabled={deshabilitado}
        className="mt-4 w-full cursor-pointer rounded-md bg-orange-600 py-2 font-bold text-white hover:bg-orange-700 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {deshabilitado ? "Ocupado" : "Reservar"}
      </button>
    </form>
  );
}

export default FormularioReserva;
