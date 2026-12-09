import { Tarea } from "../models/Tarea";

/** Contrato de persistencia con dos implementaciones: archivo y memoria. */
export interface Repositorio {
  /** @returns Las tareas guardadas. */
  cargar(): Tarea[];
  /** @param tareas Lista completa a guardar. */
  guardar(tareas: Tarea[]): void;
}
