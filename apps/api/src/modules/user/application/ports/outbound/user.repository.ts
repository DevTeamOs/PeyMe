/**
 * Puerto de salida (interfaz) UserRepository: define qué operaciones de
 * persistencia necesita la capa de aplicación sin acoplarse a PostgreSQL o pg.
 */

import { User } from "../../../domain/user.entity.js";

export interface CreateUserInput {
  nombres: string;
  apellidos: string;
  emails: string[];
  whatsapp: string | null;
  passwordHash: string;
}

export interface UserRepository {
  findById(id: string): Promise<User | null>;
  create(input: CreateUserInput): Promise<User>;
}