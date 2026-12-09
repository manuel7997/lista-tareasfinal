import path from "path";
import promptSync from "prompt-sync";
import { ServicioTareas } from "./negocio/ServicioTareas";
import { mostrarMenu } from "./presentacion/menu";
import { Repositorio } from "./repositorio/Repositorio";
import { RepositorioJSON } from "./repositorio/RepositorioJSON";
import { RepositorioMemoria } from "./repositorio/RepositorioMemoria";
import { generateId } from "./utils/id";

/**
 * @param argumentos Argumentos de consola.
 * @returns Memoria con --demo; archivo en otro caso.
 */
const elegirRepositorio = (argumentos: string[]): Repositorio =>
  argumentos.includes("--demo") ? new RepositorioMemoria() : new RepositorioJSON(path.resolve("tareas.json"));

/** Crea las dependencias e inicia el menú. */
const iniciar = (): void => {
  try {
    mostrarMenu({
      preguntar: promptSync({ sigint: true }),
      mostrar: console.log,
      ahora: () => new Date().toISOString(),
      nuevoId: generateId,
      tareas: new ServicioTareas(elegirRepositorio(process.argv)),
    });
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
};

iniciar();
