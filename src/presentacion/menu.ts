import { Tarea } from "../models/Tarea";
import * as consultas from "../negocio/consultas";
import { borrar, buscar, crear, editar, Meta, ocultar, Operacion } from "../negocio/operaciones";
import { esCriterio, ordenarPor } from "../negocio/ordenes";
import { ServicioTareas } from "../negocio/ServicioTareas";
import { aplicarBorrados, armarEntrada, Campo, CAMPOS, CAMPOS_EDICION } from "./formularios";
import { formatearDetalle, formatearEstadisticas, formatearLista, formatearMenu } from "./vistas";

export type Contexto = {
  preguntar: (texto: string) => string;
  mostrar: (texto: string) => void;
  ahora: () => string;
  nuevoId: () => string;
  tareas: ServicioTareas;
};

type Accion = (c: Contexto) => void;

/**
 * @param c Dependencias.
 * @param campos Preguntas a realizar.
 * @returns Lo ingresado en cada campo.
 */
const pedir = (c: Contexto, campos: Campo[]): Campo[] =>
  campos.map(([clave, texto]) => [clave, c.preguntar(texto).trim()]);

/**
 * @param c Dependencias.
 * @param id ID de la tarea.
 * @returns El ID junto con la fecha actual.
 */
const meta = (c: Contexto, id: string): Meta => ({ id, ahora: c.ahora() });

/**
 * @param c Dependencias.
 * @param operacion Cambio a aplicar.
 * @param exito Mensaje si sale bien.
 */
const ejecutar = (c: Contexto, operacion: Operacion, exito: string): void => {
  const r = c.tareas.aplicar(operacion);
  c.mostrar(r.ok ? exito : `Error: ${r.error}`);
};

/** @param c Dependencias. */
const agregar: Accion = (c) => {
  const titulo = c.preguntar("Título: ");
  const id = c.nuevoId();
  ejecutar(c, crear({ ...armarEntrada(pedir(c, CAMPOS)), titulo }, meta(c, id)), `Tarea creada con ID: ${id}`);
};

/** @param c Dependencias. */
const listar: Accion = (c) => {
  const criterio = c.preguntar("Orden (titulo/vencimiento/creacion/dificultad) [creacion]: ").trim() || "creacion";
  const sentido = c.preguntar("¿Ascendente? (s/n) [s]: ").trim().toLowerCase() || "s";
  if (!esCriterio(criterio) || !["s", "n"].includes(sentido)) return c.mostrar("Opción inválida.");
  c.mostrar(formatearLista(ordenarPor(criterio, sentido === "s")(c.tareas.listar())));
};

/** @param c Dependencias. */
const verDetalle: Accion = (c) => {
  const tarea = buscar(c.tareas.listar(), c.preguntar("ID: ").trim());
  c.mostrar(tarea ? formatearDetalle(tarea) : "ID no encontrado");
};

/** @param c Dependencias. */
const modificar: Accion = (c) => {
  const id = c.preguntar("ID a editar: ").trim();
  if (!buscar(c.tareas.listar(), id)) return c.mostrar("ID no encontrado");
  c.mostrar("Enter mantiene el valor. Usá - en vencimiento o relacionadas para borrarlos.");
  const entrada = aplicarBorrados(armarEntrada(pedir(c, CAMPOS_EDICION)));
  ejecutar(c, editar(entrada, meta(c, id)), "Tarea actualizada.");
};

/**
 * Función de orden superior para las dos eliminaciones.
 * @param operacion Eliminación lógica o física.
 * @param exito Mensaje si sale bien.
 * @returns La acción de menú.
 */
const eliminar = (operacion: (m: Meta) => Operacion, exito: string): Accion => (c) =>
  ejecutar(c, operacion(meta(c, c.preguntar("ID: ").trim())), exito);

/**
 * Función de orden superior para las consultas.
 * @param crearConsulta Arma la consulta según el contexto.
 * @returns La acción de menú.
 */
const consultar = (crearConsulta: (c: Contexto) => (t: Tarea[]) => Tarea[]): Accion => (c) => {
  const consulta = crearConsulta(c);
  c.mostrar(formatearLista(consulta(c.tareas.listar())));
};

/** @param c Dependencias. */
const verEstadisticas: Accion = (c) =>
  c.mostrar(formatearEstadisticas(consultas.estadisticas(c.tareas.listar())));

const OPCIONES: Record<string, [string, Accion]> = {
  "1": ["Agregar tarea", agregar],
  "2": ["Listar tareas", listar],
  "3": ["Ver detalle", verDetalle],
  "4": ["Editar tarea", modificar],
  "5": ["Eliminar (lógico)", eliminar(ocultar, "Marcada como eliminada.")],
  "6": ["Eliminar (físico)", eliminar(borrar, "Eliminada definitivamente.")],
  "7": ["Estadísticas", verEstadisticas],
  "8": ["Prioridad alta", consultar(() => consultas.prioritarias)],
  "9": ["Vencidas", consultar((c) => consultas.vencidas(new Date(c.ahora()).toLocaleDateString("en-CA")))],
  "10": ["Relacionadas", consultar((c) => consultas.relacionadas(c.preguntar("ID: ").trim()))],
};

/**
 * Menú recursivo; el caso base es la opción 0.
 * @param c Dependencias.
 */
export const mostrarMenu = (c: Contexto): void => {
  c.mostrar(formatearMenu(Object.entries(OPCIONES).map(([k, [texto]]) => `${k}) ${texto}`)));
  const opcion = c.preguntar("> ").trim();
  if (opcion === "0") return c.mostrar("Saliendo...");
  const elegida = OPCIONES[opcion];
  elegida ? elegida[1](c) : c.mostrar("Opción no reconocida.");
  mostrarMenu(c);
};
