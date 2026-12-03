"use client";

import Link from "next/link";
import { useTareas } from "./TareasProvider";
import { FaMinusCircle } from "react-icons/fa";

const TareaItem = ({ tarea }) => {
  const { id, titulo, hecha, creada } = tarea;
  const { alternarTarea, eliminarTarea } = useTareas();
  return (
    <article className="inline-flex flex-col rounded-lg m-2 p-1.5 bg-gray-900">
      <div className="inline-flex justify-center items-center">
        <Link className="text-2xl" href={`/tarea/${id}`}>
          {titulo}
        </Link>
        <p className="mx-1.5 text-gray-400">({creada})</p>
      </div>
      <p
        className={
          hecha
            ? "inline-flex justify-center text-lg mb-1 text-green-300"
            : "inline-flex justify-center text-lg mb-1 text-yellow-300"
        }
      >
        {hecha ? "Hecha" : "Pendiente"}
      </p>
      <div className="inline-flex justify-center items-cener">
        <input
          className="mx-3 size-4"
          type="checkbox"
          checked={hecha}
          onChange={() => alternarTarea(id)}
        />
        <button
          className="inline-flex items-center px-1 py-0.5 rounded-md bg-red-800"
          onClick={() => eliminarTarea(id)}
        >
          <FaMinusCircle className="mr-1" />
          Borrar
        </button>
      </div>
    </article>
  );
};

export default TareaItem;
