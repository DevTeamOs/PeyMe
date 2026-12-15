/**
 * Puerto de salida (interfaz) BusinessRepository: define las operaciones de
 * persistencia que necesita la capa de aplicación sin acoplarse a PostgreSQL.
 */

import type { Business } from "../../../domain/business.entity.js";

export interface CreateBusinessInput {
  usuarioId: string;
  nombreNegocio: string;
  tipoNegocio: string;
}

export interface BusinessRepository {
  create(input: CreateBusinessInput): Promise<Business>;
  findByIdAndUserId(id: string, usuarioId: string): Promise<Business | null>;
  searchByUserId(usuarioId: string, nombre?: string): Promise<Business[]>;
}
