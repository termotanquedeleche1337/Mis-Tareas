"use client";
import { useState } from "react";
import { useTareas } from "./TareasProvider";
import { FaPlusCircle } from "react-icons/fa";

const FormularioTarea = () => {
  const [texto, setTexto] = useState("");
  const { agregarTarea } = useTareas();

  const manejarAgregar = () => {
    if (texto.trim() === "") return; // no aceptamos tareas vacias
    agregarTarea(texto.trim());
    setTexto(""); // limpiamos el input
  };

  return (
    <div className="flex justify-center items-center m-4">
      <input
        className="bg-gray-800 px-1 py-0.5"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Nueva tarea..."
      />
      <button
        className="inline-flex items-center mx-2 bg-gray-600 px-2 py-1 rounded-md"
        onClick={manejarAgregar}
      >
        <FaPlusCircle className="mr-1.5" />
        Agregar
      </button>
    </div>
  );
};

export default FormularioTarea;
