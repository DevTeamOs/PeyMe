/**
 * Puerto de salida (interfaz) UserRepository: define qué operaciones de
 * persistencia necesita la capa de aplicación sin acoplarse a PostgreSQL o pg.
 */

import type { User } from "../../../domain/user.entity.js";

export interface UserRepository {
  findById(id: string): Promise<User | null>;
}