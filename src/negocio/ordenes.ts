import { DIFICULTADES, Tarea } from "../models/Tarea";
import { componer } from "./componer";

export type Criterio = "titulo" | "vencimiento" | "creacion" | "dificultad";
type Comparador = (a: Tarea, b: Tarea) => number;

/** Cada criterio es una estrategia: reemplaza al switch. */
const COMPARADORES: Record<Criterio, Comparador> = {
  titulo: (a, b) => a.titulo.localeCompare(b.titulo),
  vencimiento: (a, b) => (a.vencimiento ?? "").localeCompare(b.vencimiento ?? ""),
  creacion: (a, b) => a.createdAt.localeCompare(b.createdAt),
  dificultad: (a, b) => DIFICULTADES.indexOf(a.dificultad) - DIFICULTADES.indexOf(b.dificultad),
};

/**
 * @param v Texto ingresado.
 * @returns Si es un criterio válido.
 */
export const esCriterio = (v: string): v is Criterio => Object.keys(COMPARADORES).includes(v);

/**
 * @param criterio Orden elegido.
 * @returns Función que deja al final las tareas sin fecha.
 */
const sinFechaAlFinal = (criterio: Criterio) => (tareas: Tarea[]): Tarea[] =>
  criterio === "vencimiento"
    ? [...tareas].sort((a, b) => Number(!a.vencimiento) - Number(!b.vencimiento))
    : tareas;

/**
 * @param criterio Atributo.
 * @param ascendente Sentido.
 * @returns Función que ordena una copia.
 */
export const ordenarPor = (criterio: Criterio, ascendente: boolean) => {
  const sentido = ascendente ? 1 : -1;
  /** @param tareas Lista. @returns Copia ordenada. */
  const ordenar = (tareas: Tarea[]): Tarea[] =>
    [...tareas].sort((a, b) => sentido * COMPARADORES[criterio](a, b));
  return componer(ordenar, sinFechaAlFinal(criterio));
};
