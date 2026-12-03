import TareaItem from "./TareaItem";
import { useTareas } from "./TareasProvider";

const ListaTareas = () => {
  const { tareas, limpiarTareas, cargado } = useTareas();
  const pendientes = tareas.filter((tarea) => !tarea.hecha);

  if (!cargado) return <p>Cargando...</p>;

  return (
    <>
      <div className="flex justify-center items-center">
        <p className="mx-2">
          {pendientes.length} pendientes de {tareas.length}
        </p>
        <button
          className="bg-rose-800 px-1 rounded-md"
          onClick={() => limpiarTareas()}
        >
          Borrar tareas hechas
        </button>
      </div>
      <section className="grid grid-cols-3">
        {tareas.map((tarea) => (
          <TareaItem key={tarea.id} tarea={tarea} />
        ))}
      </section>
    </>
  );
};

export default ListaTareas;
