import { Tarea } from "../models/Tarea";
import { estaActiva } from "./predicados";
import { Entrada, Resultado, validar } from "./validadores";

/** Operación pura: recibe la lista actual y devuelve la nueva. */
export type Operacion = (tareas: Tarea[]) => Resultado<Tarea[]>;
export type Meta = { id: string; ahora: string };

const NO_ENCONTRADA = { ok: false as const, error: "ID no encontrado" };

/**
 * @param tareas Lista actual.
 * @param id ID buscado.
 * @returns La tarea activa con ese ID, si existe.
 */
export const buscar = (tareas: Tarea[], id: string): Tarea | undefined =>
  tareas.filter(estaActiva).find((t) => t.id === id);

/**
 * @param entrada Campos ingresados.
 * @param tareas Lista actual.
 * @param propio ID de la tarea editada.
 * @returns Los datos normalizados o el error.
 */
const revisar = (entrada: Entrada, tareas: Tarea[], propio?: string) => {
  const mala = entrada.relacionadas?.find((r) => r === propio || !buscar(tareas, r));
  return mala ? { ok: false as const, error: `ID relacionado inválido: ${mala}` } : validar(entrada);
};

/**
 * @param entrada Campos de la tarea nueva.
 * @param meta ID y fecha de creación.
 * @returns La operación de alta.
 */
export const crear = (entrada: Entrada & { titulo: string }, meta: Meta): Operacion => (tareas) => {
  const datos = revisar(entrada, tareas);
  if (!datos.ok) return datos;
  const nueva = new Tarea({
    descripcion: "", estado: "Pendiente", vencimiento: null, dificultad: "Fácil",
    prioridad: "Media", relacionadas: [], ...datos.valor, titulo: datos.valor.titulo!,
    id: meta.id, deleted: false, createdAt: meta.ahora, updatedAt: meta.ahora,
  });
  return { ok: true, valor: [...tareas, nueva] };
};

/**
 * @param entrada Campos a cambiar.
 * @param meta ID de la tarea y fecha de edición.
 * @returns La operación de edición.
 */
export const editar = (entrada: Entrada, meta: Meta): Operacion => (tareas) => {
  if (!buscar(tareas, meta.id)) return NO_ENCONTRADA;
  const datos = revisar(entrada, tareas, meta.id);
  if (!datos.ok) return datos;
  return { ok: true, valor: tareas.map((t) => (t.id === meta.id ? t.modificar(datos.valor, meta.ahora) : t)) };
};

/**
 * @param meta ID de la tarea y fecha.
 * @returns La operación de eliminación lógica.
 */
export const ocultar = (meta: Meta): Operacion => (tareas) =>
  buscar(tareas, meta.id)
    ? { ok: true, valor: tareas.map((t) => (t.id === meta.id ? t.modificar({ deleted: true }, meta.ahora) : t)) }
    : NO_ENCONTRADA;

/**
 * @param meta ID de la tarea y fecha.
 * @returns La operación de eliminación física, que también quita referencias.
 */
export const borrar = (meta: Meta): Operacion => (tareas) => {
  if (!tareas.some((t) => t.id === meta.id)) return NO_ENCONTRADA;
  /** @param t Tarea. @returns La tarea sin la referencia borrada. */
  const sinReferencia = (t: Tarea): Tarea =>
    t.relacionadas.includes(meta.id)
      ? t.modificar({ relacionadas: t.relacionadas.filter((r) => r !== meta.id) }, meta.ahora)
      : t;
  return { ok: true, valor: tareas.filter((t) => t.id !== meta.id).map(sinReferencia) };
};
