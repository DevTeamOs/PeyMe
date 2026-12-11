/**
 * Implementación de UserRepository con PostgreSQL (pg): ejecuta la consulta
 * sobre public.usuarios y mapea las filas SQL hacia la entidad de dominio User.
 */

import { pool } from "../../../../shared/infrastructure/database/supabase/db.js";
import type { UserRepository } from "../../application/ports/outbound/user.repository.js";
import type { User } from "../../domain/user.entity.js";

interface UsuarioRow {
  user_id: string;
  created_at: Date;
  nombres: string;
  apellidos: string;
  email: string[];
  whatsapp: string | null;
}

export class PgUserRepository implements UserRepository {
  async findById(id: string): Promise<User | null> {
    const result = await pool.query<UsuarioRow>(
      `SELECT
         user_id,
         created_at,
         nombres,
         apellidos,
         email,
         whatsapp
       FROM public.usuarios
       WHERE user_id = $1
       LIMIT 1;`,
      [id]
    );

    const row = result.rows[0];
    if (!row) {
      return null;
    }

    return {
      id: row.user_id,
      createdAt: new Date(row.created_at),
      nombres: row.nombres,
      apellidos: row.apellidos,
      emails: row.email,
      whatsapp: row.whatsapp,
    };
  }
}