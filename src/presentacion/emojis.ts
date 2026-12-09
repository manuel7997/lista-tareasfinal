import { DIFICULTADES, Dificultad } from "../models/Tarea";

/**
 * @param lleno Símbolo activo.
 * @param vacio Símbolo inactivo.
 * @returns Función que dibuja la dificultad.
 */
const barra = (lleno: string, vacio: string) => (d: Dificultad): string => {
  const nivel = DIFICULTADES.indexOf(d) + 1;
  return lleno.repeat(nivel) + vacio.repeat(DIFICULTADES.length - nivel);
};

export const dificultadEnLunas = barra("🌕", "🌑");
export const dificultadEnEstrellas = barra("★", "☆");
