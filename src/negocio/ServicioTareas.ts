import { Tarea } from "../models/Tarea";
import { Repositorio } from "../repositorio/Repositorio";
import { Operacion } from "./operaciones";
import { estaActiva } from "./predicados";
import { Resultado } from "./validadores";

/** Conecta las funciones puras con el almacenamiento. */
export class ServicioTareas {
  /** @param repositorio Cualquier implementación de Repositorio. */
  constructor(private readonly repositorio: Repositorio) {}

  /** @returns Las tareas no eliminadas. */
  listar(): Tarea[] {
    return this.repositorio.cargar().filter(estaActiva);
  }

  /**
   * @param operacion Cambio a realizar sobre la lista.
   * @returns La lista guardada o el error.
   */
  aplicar(operacion: Operacion): Resultado<Tarea[]> {
    const resultado = operacion(this.repositorio.cargar());
    if (resultado.ok) this.repositorio.guardar(resultado.valor);
    return resultado;
  }
}
