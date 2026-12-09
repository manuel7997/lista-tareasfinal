import { existsSync, readFileSync, writeFileSync } from "fs";
import { Tarea } from "../models/Tarea";
import { leerRegistro } from "./leerRegistro";
import { Repositorio } from "./Repositorio";

/**
 * @param texto Contenido del archivo.
 * @returns El valor leído, o undefined si no es JSON.
 */
const interpretar = (texto: string): unknown => {
  try {
    return JSON.parse(texto);
  } catch {
    return undefined;
  }
};

/** Guarda las tareas en un archivo JSON. */
export class RepositorioJSON implements Repositorio {
  /** @param ruta Ubicación del archivo. */
  constructor(private readonly ruta: string) {}

  /**
   * @returns Las tareas del archivo.
   * @throws {Error} Si no es JSON, no es una lista o tiene registros inválidos.
   */
  cargar(): Tarea[] {
    if (!existsSync(this.ruta)) return [];
    const datos = interpretar(readFileSync(this.ruta, "utf-8"));
    const tareas = Array.isArray(datos) ? datos.map(leerRegistro) : [undefined];
    if (tareas.includes(undefined)) throw new Error(`Hay datos inválidos en ${this.ruta}.`);
    return tareas as Tarea[];
  }

  /**
   * @param tareas Lista completa a guardar.
   * @throws {Error} Si no se puede escribir.
   */
  guardar(tareas: Tarea[]): void {
    writeFileSync(this.ruta, JSON.stringify(tareas.map((t) => t.toJSON()), null, 2), "utf-8");
  }
}
