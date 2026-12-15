/**
 * Implementación de UserRepository con PostgreSQL (pg): ejecuta las consultas
 * sobre public.usuarios y mapea las filas SQL hacia la entidad de dominio User.
 */

import { pool } from "../../../../shared/infrastructure/database/supabase/db.js";
import {
  CreateUserInput,
  UserRepository,
  UserWithPasswordHash,
} from "../../application/ports/outbound/user.repository.js";
import type { User } from "../../domain/user.entity.js";
import {
  EmailAlreadyRegisteredError,
  WhatsAppAlreadyRegisteredError,
} from "../../domain/exceptions/user.errors.js";

interface UsuarioRow {
  usuario_id: string;
  created_at: Date;
  nombres: string;
  apellidos: string;
  email: string;
  whatsapp: string | null;
  password?: string;
}

function getPgErrorField(error: unknown, field: "code" | "constraint"): string | undefined {
  if (!error || typeof error !== "object") return undefined;
  const err = error as Record<string, unknown>;
  if (typeof err[field] === "string") return err[field];

  const cause = err.cause;
  if (cause && typeof cause === "object") {
    const causeValue = (cause as Record<string, unknown>)[field];
    if (typeof causeValue === "string") return causeValue;
  }

  return undefined;
}

function toUser(row: UsuarioRow): User {
  return {
    id: row.usuario_id,
    createdAt: row.created_at,
    nombres: row.nombres,
    apellidos: row.apellidos,
    emails: row.email,
    whatsapp: row.whatsapp ?? null,
  };
}

export class PgUserRepository implements UserRepository {
  async findById(id: string): Promise<User | null> {
    const query = `
      SELECT usuario_id, created_at, nombres, apellidos, email, whatsapp
      FROM public.usuarios
      WHERE usuario_id = $1
    `;
    const result = await pool.query<UsuarioRow>(query, [id]);

    const row = result.rows[0];
    return row ? toUser(row) : null;
  }

  async findByEmail(email: string): Promise<UserWithPasswordHash | null> {
    const query = `
      SELECT usuario_id, created_at, nombres, apellidos, email, whatsapp, password
      FROM public.usuarios
      WHERE email = $1
    `;
    const result = await pool.query<UsuarioRow>(query, [email]);

    const row = result.rows[0];
    if (!row) return null;

    return { ...toUser(row), passwordHash: row.password ?? "" };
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
      const result = await pool.query<UsuarioRow>(query, values);
      const row = result.rows[0] as UsuarioRow;
      return toUser(row);
    } catch (error: unknown) {
      if (getPgErrorField(error, "code") === "23505") {
        if (getPgErrorField(error, "constraint") === "usuarios_whatsapp_key") {
          throw new WhatsAppAlreadyRegisteredError();
        }
        throw new EmailAlreadyRegisteredError();
      }
      throw error;
    }
  }
}
