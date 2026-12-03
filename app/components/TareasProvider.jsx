"use client";
import { createContext, useContext, useState, useEffect } from "react";

const TareasContext = createContext();
export const TareasProvider = ({ children }) => {
  const [tareas, setTareas] = useState([]);
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    const guardadas = localStorage.getItem("tareas");
    if (guardadas) {
      setTareas(JSON.parse(guardadas));
    }
    setCargado(true);
  }, []);

  // cada vez que cambian: guardar (solo después de cargar)
  useEffect(() => {
    if (cargado) {
      localStorage.setItem("tareas", JSON.stringify(tareas));
    }
  }, [tareas, cargado]);

  const agregarTarea = (titulo) => {
    const nueva = {
      id: Date.now(),
      titulo: titulo,
      hecha: false,
      creada: new Date().toLocaleDateString("es-CO"),
    };
    setTareas([...tareas, nueva]);
  };

  const alternarTarea = (id) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, hecha: !tarea.hecha } : tarea,
      ),
    );
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  };

  const limpiarTareas = () => {
    setTareas(tareas.filter((tarea) => tarea.hecha === false))
  }

  return (
    <TareasContext.Provider
      value={{ tareas, cargado, agregarTarea, alternarTarea, eliminarTarea, limpiarTareas }}
    >
      {children}
    </TareasContext.Provider>
  );
};

export const useTareas = () => useContext(TareasContext);
