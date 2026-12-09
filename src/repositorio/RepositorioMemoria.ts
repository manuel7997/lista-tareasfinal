import { Tarea } from "../models/Tarea";
import { Repositorio } from "./Repositorio";

/** Guarda las tareas solo mientras el programa está abierto (modo demo). */
export class RepositorioMemoria implements Repositorio {
  private tareas: Tarea[] = [];

  /** @returns Una copia de la lista en memoria. */
  cargar(): Tarea[] {
    return [...this.tareas];
  }

  /** @param tareas Lista completa a guardar. */
  guardar(tareas: Tarea[]): void {
    this.tareas = [...tareas];
  }
}
