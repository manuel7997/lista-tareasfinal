import { DatosTarea, Tarea, TareaJSON } from "../models/Tarea";
import { validar } from "../negocio/validadores";

const TEXTOS = ["titulo", "descripcion", "estado", "dificultad", "prioridad"] as const;

/**
 * Valida un registro leído del archivo.
 * @param dato Valor sin verificar.
 * @returns La tarea, o undefined si algún campo es inválido.
 */
export const leerRegistro = (dato: unknown): Tarea | undefined => {
  const d = { descripcion: "", relacionadas: [], deleted: false, vencimiento: null, ...(dato as object) } as unknown as TareaJSON;
  const tiposValidos =
    [...TEXTOS, "id", "createdAt", "updatedAt"].every((k) => typeof d[k as keyof TareaJSON] === "string") &&
    (d.vencimiento === null || typeof d.vencimiento === "string") &&
    typeof d.deleted === "boolean" &&
    Array.isArray(d.relacionadas) && d.relacionadas.every((r) => typeof r === "string");
  if (!tiposValidos) return undefined;
  const { titulo, descripcion, estado, dificultad, prioridad, vencimiento, relacionadas } = d;
  const revisado = validar({ titulo, descripcion, estado, dificultad, prioridad, vencimiento, relacionadas });
  return revisado.ok ? new Tarea({ ...d, ...(revisado.valor as DatosTarea) }) : undefined;
};
