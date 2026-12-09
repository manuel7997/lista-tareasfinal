/**
 * @param funciones Funciones a encadenar.
 * @returns Su composición de izquierda a derecha.
 */
export const componer = <T>(...funciones: ((x: T) => T)[]) => (inicial: T): T =>
  funciones.reduce((valor, f) => f(valor), inicial);
