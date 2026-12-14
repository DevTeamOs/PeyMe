/**
 * Implementación de UserRepository con PostgreSQL (pg): ejecuta la consulta
 * sobre public.usuarios y mapea las filas SQL hacia la entidad de dominio User.
 */

import { pool } from "../../../../shared/infrastructure/database/supabase/db.js";
import { CreateUserInput, UserRepository } from "../../application/ports/outbound/user.repository.js";
import type { User } from "../../domain/user.entity.js";
import { EmailAlreadyRegisteredError } from "../../domain/exceptions/user.errors.js";

interface UsuarioRow {
  usuario_id: string;
  created_at: Date;
  nombres: string;
  apellidos: string;
  email: string;
  whatsapp: string | null;
}

function getPgErrorCode(error: unknown): string | undefined {
  if (!error || typeof error !== "object") return undefined;
  const err = error as { code?: unknown; cause?: { code?: unknown } };
  if (typeof err.code === "string") return err.code;
  if (err.cause && typeof err.cause.code === "string") return err.cause.code;
  return undefined;
}

export class PgUserRepository implements UserRepository {
  async findById(id: string): Promise<User | null> {
    const query = `
      SELECT usuario_id, created_at, nombres, apellidos, email, whatsapp
      FROM public.usuarios
      WHERE usuario_id = $1
    `;
    const result = await pool.query(query, [id]);

    if (result.rows.length === 0) return null;

    const row = result.rows[0];
    return {
      id: row.usuario_id,
      createdAt: row.created_at,
      nombres: row.nombres,
      apellidos: row.apellidos,
      emails: row.email,
      whatsapp: row.whatsapp ?? null,
    };
  }

  async create(input: CreateUserInput): Promise<User> {
    const query = `
      INSERT INTO public.usuarios (nombres, apellidos, email, whatsapp, password)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING usuario_id, created_at, nombres, apellidos, email, whatsapp
    `;
    const values = [
      input.nombres,
      input.apellidos,
      input.emails,
      input.whatsapp,
      input.passwordHash,
    ];

    try {
      const result = await pool.query(query, values);
      const row = result.rows[0];

      return {
        id: row.usuario_id,
        createdAt: row.created_at,
        nombres: row.nombres,
        apellidos: row.apellidos,
        emails: row.email,
        whatsapp: row.whatsapp ?? null,
      };
    } catch (error: unknown) {
      if (getPgErrorCode(error) === "23505") {
        throw new EmailAlreadyRegisteredError();
      }
      throw error;
    }
  }
}