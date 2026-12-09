import { Tarea } from "../models/Tarea";
import { esPrioridadAlta, estaRelacionadaCon, estaVencida } from "./predicados";
import { contarPor } from "./reportes";

/**
 * @param tareas Tareas activas.
 * @returns Las de prioridad alta.
 */
export const prioritarias = (tareas: Tarea[]): Tarea[] => tareas.filter(esPrioridadAlta);

/**
 * @param hoy Fecha YYYY-MM-DD.
 * @returns Función que filtra las vencidas.
 */
export const vencidas = (hoy: string) => (tareas: Tarea[]): Tarea[] => tareas.filter(estaVencida(hoy));

/**
 * @param id ID de la tarea de origen.
 * @returns Función que filtra las vinculadas en cualquier sentido.
 */
export const relacionadas = (id: string) => (tareas: Tarea[]): Tarea[] => {
  const origen = tareas.find((t) => t.id === id);
  return origen ? tareas.filter(estaRelacionadaCon(origen)) : [];
};

/**
 * @param tareas Tareas activas.
 * @returns Total y distribución por estado y dificultad.
 */
export const estadisticas = (tareas: Tarea[]) => ({
  total: tareas.length,
  porEstado: contarPor(tareas, "estado"),
  porDificultad: contarPor(tareas, "dificultad"),
});
