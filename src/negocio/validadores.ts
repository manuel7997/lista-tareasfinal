import { DatosTarea, DIFICULTADES, ESTADOS, PRIORIDADES } from "../models/Tarea";

export type Resultado<T> = { ok: true; valor: T } | { ok: false; error: string };
export type Entrada = Partial<Record<Exclude<keyof DatosTarea, "relacionadas">, string | null>> & { relacionadas?: string[] };

/**
 * @param s Texto.
 * @returns Minúsculas y sin acentos.
 */
const normalizar = (s: string): string =>
  s.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/**
 * @param opciones Valores permitidos.
 * @returns Función que devuelve la escritura oficial.
 */
const opcion = (opciones: readonly string[]) => (v: string) =>
  opciones.find((o) => normalizar(o) === normalizar(v));

/**
 * @param v Texto.
 * @returns La fecha si existe y es YYYY-MM-DD.
 */
const fecha = (v: string): string | undefined => {
  const d = new Date(v);
  const valida = /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(d.getTime()) && d.toISOString().startsWith(v);
  return valida ? v : undefined;
};

const REGLAS: Record<string, (v: any) => unknown> = {
  titulo: (v: string) => v.trim() || undefined,
  descripcion: (v: string) => v.trim(),
  estado: opcion(ESTADOS),
  dificultad: opcion(DIFICULTADES),
  prioridad: opcion(PRIORIDADES),
  vencimiento: (v: string | null) => (v === null ? null : fecha(v)),
  relacionadas: (v: string[]) => [...new Set(v)],
};

/**
 * @param entrada Campos a revisar.
 * @returns Los campos normalizados o el primer error.
 */
export const validar = (entrada: Entrada): Resultado<Partial<DatosTarea>> => {
  const campos = Object.entries(entrada).map(([k, v]) => [k, REGLAS[k](v)] as const);
  const invalido = campos.find(([, v]) => v === undefined);
  return invalido
    ? { ok: false, error: `Valor inválido en ${invalido[0]}` }
    : { ok: true, valor: Object.fromEntries(campos) as Partial<DatosTarea> };
};
