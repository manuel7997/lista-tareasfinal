import { Entrada } from "../negocio/validadores";

export type Campo = [clave: string, texto: string];

export const CAMPOS: Campo[] = [
  ["descripcion", "Descripción: "],
  ["vencimiento", "Vencimiento (YYYY-MM-DD): "],
  ["dificultad", "Dificultad (Fácil/Media/Difícil): "],
  ["prioridad", "Prioridad (Alta/Media/Baja): "],
  ["relacionadas", "IDs relacionadas (separados por coma): "],
];

export const CAMPOS_EDICION: Campo[] = [
  ["titulo", "Título: "],
  ["estado", "Estado (Pendiente/En Curso/Completada): "],
  ...CAMPOS,
];

/**
 * @param texto IDs separados por coma.
 * @returns La lista de IDs.
 */
const separarIds = (texto: string): string[] => texto.split(",").map((s) => s.trim()).filter(Boolean);

/**
 * @param respuestas Pares campo y texto ingresado.
 * @returns La entrada sin los campos vacíos.
 */
export const armarEntrada = (respuestas: Campo[]): Entrada =>
  Object.fromEntries(
    respuestas
      .filter(([, v]) => v !== "")
      .map(([k, v]) => [k, k === "relacionadas" ? separarIds(v) : v])
  );

/**
 * @param entrada Entrada de edición.
 * @returns La entrada con "-" traducido a borrado.
 */
export const aplicarBorrados = (entrada: Entrada): Entrada => ({
  ...entrada,
  ...(entrada.vencimiento === "-" && { vencimiento: null }),
  ...(entrada.relacionadas?.[0] === "-" && { relacionadas: [] }),
});
