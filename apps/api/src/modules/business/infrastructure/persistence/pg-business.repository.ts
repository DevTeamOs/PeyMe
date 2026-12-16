/**
 * Implementación de BusinessRepository con PostgreSQL (pg): ejecuta las
 * consultas sobre public.negocio y mapea las filas SQL a la entidad Business.
 */

import { pool } from "../../../../shared/infrastructure/database/supabase/db.js";
import type { Business } from "../../domain/business.entity.js";
import type {
  BusinessRepository,
  CreateBusinessInput,
} from "../../application/ports/outbound/business.repository.js";

interface NegocioRow {
  negocio_id: string;
  created_at: Date;
  usuario_id: string;
  nombre_negocio: string | null;
  tipo_negocio: string | null;
}

function getPgErrorCode(error: unknown): string | undefined {
  if (!error || typeof error !== "object") return undefined;
  const err = error as Record<string, unknown>;
  if (typeof err.code === "string") return err.code;

  const cause = err.cause;
  if (cause && typeof cause === "object") {
    const causeCode = (cause as Record<string, unknown>).code;
    if (typeof causeCode === "string") return causeCode;
  }

  return undefined;
}

function escapeLikePattern(value: string): string {
  return value.replace(/[\\%_]/g, "\\$&");
}

function toBusiness(row: NegocioRow): Business {
  return {
    id: row.negocio_id,
    createdAt: row.created_at,
    usuarioId: row.usuario_id,
    nombreNegocio: row.nombre_negocio ?? "",
    tipoNegocio: row.tipo_negocio ?? "",
  };
}

export class PgBusinessRepository implements BusinessRepository {
  async create(input: CreateBusinessInput): Promise<Business> {
    const query = `
      INSERT INTO public.negocio (usuario_id, nombre_negocio, tipo_negocio)
      VALUES ($1, $2, $3)
      RETURNING negocio_id, created_at, usuario_id, nombre_negocio, tipo_negocio
    `;
    const result = await pool.query<NegocioRow>(query, [
      input.usuarioId,
      input.nombreNegocio,
      input.tipoNegocio,
    ]);

    const row = result.rows[0] as NegocioRow;
    return toBusiness(row);
  }

  async findByIdAndUserId(id: string, usuarioId: string): Promise<Business | null> {
    const query = `
      SELECT negocio_id, created_at, usuario_id, nombre_negocio, tipo_negocio
      FROM public.negocio
      WHERE negocio_id = $1 AND usuario_id = $2
    `;

    try {
      const result = await pool.query<NegocioRow>(query, [id, usuarioId]);
      const row = result.rows[0];
      return row ? toBusiness(row) : null;
    } catch (error: unknown) {
      // Un id con formato no UUID no puede existir: se trata como no encontrado.
      if (getPgErrorCode(error) === "22P02") return null;
      throw error;
    }
  }

  async searchByUserId(usuarioId: string, nombre?: string): Promise<Business[]> {
    const trimmedName = nombre?.trim();

    if (trimmedName) {
      const query = `
        SELECT negocio_id, created_at, usuario_id, nombre_negocio, tipo_negocio
        FROM public.negocio
        WHERE usuario_id = $1 AND nombre_negocio ILIKE $2 ESCAPE '\\'
        ORDER BY created_at DESC
      `;
      const result = await pool.query<NegocioRow>(query, [
        usuarioId,
        `%${escapeLikePattern(trimmedName)}%`,
      ]);
      return result.rows.map(toBusiness);
    }

    const query = `
      SELECT negocio_id, created_at, usuario_id, nombre_negocio, tipo_negocio
      FROM public.negocio
      WHERE usuario_id = $1
      ORDER BY created_at DESC
    `;
    const result = await pool.query<NegocioRow>(query, [usuarioId]);
    return result.rows.map(toBusiness);
  }
}
