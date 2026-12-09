import { Tarea } from "../models/Tarea";

/**
 * ¿La tarea no está eliminada?
 * @param t Tarea a evaluar (o dato de comparación).
 * @returns Verdadero si cumple.
 */
export const estaActiva = (t: Tarea): boolean => !t.deleted;

/**
 * ¿Tiene prioridad alta?
 * @param t Tarea a evaluar (o dato de comparación).
 * @returns Verdadero si cumple.
 */
export const esPrioridadAlta = (t: Tarea): boolean => t.prioridad === "Alta";

/**
 * ¿Venció antes de la fecha dada (YYYY-MM-DD) sin completarse?
 * @param t Tarea a evaluar (o dato de comparación).
 * @returns Verdadero si cumple.
 */
export const estaVencida = (hoy: string) => (t: Tarea): boolean =>
  t.estado !== "Completada" && t.vencimiento !== null && t.vencimiento < hoy;

/**
 * ¿Alguna de las dos tareas referencia a la otra?
 * @param t Tarea a evaluar (o dato de comparación).
 * @returns Verdadero si cumple.
 */
export const estaRelacionadaCon = (origen: Tarea) => (t: Tarea): boolean =>
  t.id !== origen.id && (t.relacionadas.includes(origen.id) || origen.relacionadas.includes(t.id));
