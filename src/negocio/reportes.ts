import { Tarea } from "../models/Tarea";

export type Conteo = Record<string, { cantidad: number; porcentaje: number }>;

/**
 * @param tareas Tareas a contar.
 * @param atributo Criterio de agrupación.
 * @returns Cantidad y porcentaje por valor.
 */
export const contarPor = (tareas: Tarea[], atributo: "estado" | "dificultad"): Conteo =>
  tareas.reduce<Conteo>((acc, t) => {
    const cantidad = (acc[t[atributo]]?.cantidad ?? 0) + 1;
    const porcentaje = Math.round((cantidad / tareas.length) * 10000) / 100;
    return { ...acc, [t[atributo]]: { cantidad, porcentaje } };
  }, {});
