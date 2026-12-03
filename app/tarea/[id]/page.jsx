"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useTareas } from "../../components/TareasProvider";
import { FaBackward } from "react-icons/fa";

const DetalleTarea = () => {
  const { id } = useParams();
  const { tareas, cargado, alternarTarea } = useTareas();
  // el id de la URL llega como texto, por eso comparamos con String()
  const tarea = tareas.find((t) => String(t.id) === id);

  if (!cargado) return <p>Cargando...</p>;

  if (!tarea) {
    return (
      <div className="inline-flex justify-center flex-col">
        <h1 className="inline-flex justify-center text-3xl my-4 p-3">
          Tarea no encontrada
        </h1>
        <div className="inline-flex justify-center">
          <Link
            className="inline-flex items-center justify-center text-lg my-3 rounded-md bg-gray-700 px-2 py-1"
            href="/"
          >
            <FaBackward className="mr-1" />
            Volver
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex justify-center flex-col">
      <div className="inline-flex justify-center">
        <h1 className="justify-center text-3xl my-4 p-3 bg-gray-800 rounded-sm">
          {tarea.titulo}
        </h1>
      </div>
      <div className="inline-flex justify-center">
        <p className="mr-4">Creada el: {tarea.creada}</p>
        <p>
          Estado:{" "}
          <span className={tarea.hecha ? "text-green-300" : "text-yellow-300"}>
            {tarea.hecha ? "Hecha" : "Pendiente"}
          </span>
        </p>
      </div>
      <div className="inline-flex justify-center">
        <Link
          className="inline-flex items-center justify-center text-lg my-3 rounded-md bg-gray-700 px-2 py-1"
          href="/"
        >
          <FaBackward className="mr-1" />
          Volver
        </Link>
      </div>
    </div>
  );
};

export default DetalleTarea;
