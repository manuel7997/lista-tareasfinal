import { Tarea } from "../models/Tarea";
import { Conteo } from "../negocio/reportes";
import { dificultadEnEstrellas, dificultadEnLunas } from "./emojis";

/**
 * @param t Tarea.
 * @returns Una línea para listados.
 */
export const formatearTarea = (t: Tarea): string =>
  `${t.describe()} ${dificultadEnLunas(t.dificultad)} ${dificultadEnEstrellas(t.dificultad)} | Vence: ${t.vencimiento ?? "-"} | ID: ${t.id}`;

/**
 * @param t Tarea.
 * @returns Todos sus datos.
 */
export const formatearDetalle = (t: Tarea): string =>
  [
    formatearTarea(t),
    `Descripción: ${t.descripcion || "-"}`,
    `Prioridad: ${t.prioridad}`,
    `Relacionadas: ${t.relacionadas.join(", ") || "-"}`,
    `Creada: ${new Date(t.createdAt).toLocaleString("es-AR")}`,
    `Última edición: ${new Date(t.updatedAt).toLocaleString("es-AR")}`,
  ].join("\n");

/**
 * @param tareas Lista a mostrar.
 * @returns Lista numerada.
 */
export const formatearLista = (tareas: Tarea[]): string =>
  tareas.map((t, i) => `${i + 1}. ${formatearTarea(t)}`).join("\n") || "No hay tareas.";

/**
 * @param titulo Encabezado.
 * @param conteo Cantidades y porcentajes.
 * @returns Texto del bloque.
 */
export const formatearConteo = (titulo: string, conteo: Conteo): string =>
  [titulo, ...Object.entries(conteo).map(([k, v]) => `  ${k}: ${v.cantidad} (${v.porcentaje}%)`)].join("\n");

/**
 * @param e Estadísticas calculadas.
 * @returns Texto completo.
 */
export const formatearEstadisticas = (e: { total: number; porEstado: Conteo; porDificultad: Conteo }): string =>
  [`Total: ${e.total}`, formatearConteo("Por estado:", e.porEstado), formatearConteo("Por dificultad:", e.porDificultad)].join("\n");

/**
 * @param opciones Líneas de opciones.
 * @returns Texto del menú.
 */
export const formatearMenu = (opciones: string[]): string =>
  ["\n--- MENÚ ---", ...opciones, "0) Salir"].join("\n");
