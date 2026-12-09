import { Entity } from "./Entity";

export const ESTADOS = ["Pendiente", "En Curso", "Completada"] as const;
export const DIFICULTADES = ["Fácil", "Media", "Difícil"] as const;
export const PRIORIDADES = ["Alta", "Media", "Baja"] as const;

export type Estado = (typeof ESTADOS)[number];
export type Dificultad = (typeof DIFICULTADES)[number];
export type Prioridad = (typeof PRIORIDADES)[number];

export type DatosTarea = {
  titulo: string;
  descripcion: string;
  estado: Estado;
  vencimiento: string | null;
  dificultad: Dificultad;
  prioridad: Prioridad;
  relacionadas: string[];
};

export type TareaJSON = DatosTarea & {
  id: string;
  deleted: boolean;
  createdAt: string;
  updatedAt: string;
};

/** Tarea inmutable: cada cambio devuelve una instancia nueva. */
export class Tarea extends Entity {
  /** @param datos Todos los atributos de la tarea. */
  constructor(private readonly datos: TareaJSON) {
    super(datos.id, datos.createdAt, datos.updatedAt);
  }

  /** @returns El título. */
  get titulo() { return this.datos.titulo; }
  /** @returns La descripción. */
  get descripcion() { return this.datos.descripcion; }
  /** @returns El estado. */
  get estado() { return this.datos.estado; }
  /** @returns La fecha de vencimiento o null. */
  get vencimiento() { return this.datos.vencimiento; }
  /** @returns La dificultad. */
  get dificultad() { return this.datos.dificultad; }
  /** @returns La prioridad. */
  get prioridad() { return this.datos.prioridad; }
  /** @returns Una copia de los IDs relacionados. */
  get relacionadas() { return [...this.datos.relacionadas]; }
  /** @returns Si fue eliminada de forma lógica. */
  get deleted() { return this.datos.deleted; }

  /**
   * @param cambios Atributos a reemplazar.
   * @param ahora Fecha ISO de la edición.
   * @returns Una copia modificada.
   */
  modificar(cambios: Partial<TareaJSON>, ahora: string): Tarea {
    return new Tarea({ ...this.datos, ...cambios, updatedAt: ahora });
  }

  /** @returns El objeto serializable. */
  toJSON(): TareaJSON {
    return { ...this.datos, relacionadas: this.relacionadas };
  }

  /** @returns Resumen de una línea. */
  describe(): string {
    return `${this.titulo} [${this.dificultad}] (${this.estado})`;
  }
}
