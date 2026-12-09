/** Clase base abstracta para entidades con ID y fechas. */
export abstract class Entity {
  /** @param id Identificador único. */
  constructor(
    readonly id: string,
    readonly createdAt: string,
    readonly updatedAt: string
  ) {}

  /** Describe la entidad en una línea. */
  abstract describe(): string;
}
