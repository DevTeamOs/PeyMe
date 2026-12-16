/**
 * Implementación de TransactionRepository con PostgreSQL (pg): opera sobre
 * public.transacciones y mapea las filas SQL a la entidad Transaction.
 */

import { pool } from "../../../../shared/infrastructure/database/supabase/db.js";
import type {
  Transaction,
  TransactionStatus,
} from "../../domain/transaction.entity.js";
import type {
  AttachCodiQrInput,
  CreatePaidTransactionInput,
  CreatePendingTransactionInput,
  MarkTransactionPaidInput,
  TransactionRepository,
} from "../../application/ports/outbound/transaction.repository.js";

interface TransaccionRow {
  id: string;
  created_at: Date;
  updated_at: Date;
  negocio_id: string;
  usuario_id: string;
  colab_id: string | null;
  tipo: string;
  monto: string | number;
  concepto: string;
  estado: TransactionStatus;
  proveedor: string;
  codi_qr_id: string | null;
  qr_string: string | null;
  num_ref: string | null;
  pey_transaction_id: string | null;
  pagado_en: Date | null;
  expira_en: Date | null;
  webhook_id: string | null;
  error_message: string | null;
}

const SELECT_COLUMNS = `
  id, created_at, updated_at, negocio_id, usuario_id, colab_id, tipo, monto,
  concepto, estado, proveedor, codi_qr_id, qr_string, num_ref,
  pey_transaction_id, pagado_en, expira_en, webhook_id, error_message
`;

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

function toDateOrNull(value: Date | string | null): Date | null {
  if (value === null || value === undefined) return null;
  return value instanceof Date ? value : new Date(value);
}

function toTransaction(row: TransaccionRow): Transaction {
  return {
    id: row.id,
    createdAt: new Date(row.created_at),
    updatedAt: new Date(row.updated_at),
    negocioId: row.negocio_id,
    usuarioId: row.usuario_id,
    colabId: row.colab_id,
    tipo: row.tipo,
    monto: Number(row.monto),
    concepto: row.concepto,
    estado: row.estado,
    proveedor: row.proveedor,
    codiQrId: row.codi_qr_id,
    qrString: row.qr_string,
    numRef: row.num_ref,
    peyTransactionId: row.pey_transaction_id,
    pagadoEn: toDateOrNull(row.pagado_en),
    expiraEn: toDateOrNull(row.expira_en),
    webhookId: row.webhook_id,
    errorMessage: row.error_message,
  };
}

export class PgTransactionRepository implements TransactionRepository {
  async createPending(input: CreatePendingTransactionInput): Promise<Transaction> {
    const query = `
      INSERT INTO public.transacciones (
        negocio_id, usuario_id, colab_id, tipo, monto, concepto, estado,
        proveedor, num_ref, expira_en
      )
      VALUES ($1, $2, NULL, $3, $4, $5, 'pendiente', 'pey', $6, $7)
      RETURNING ${SELECT_COLUMNS}
    `;
    const result = await pool.query<TransaccionRow>(query, [
      input.negocioId,
      input.usuarioId,
      input.tipo,
      input.monto,
      input.concepto,
      input.numRef,
      input.expiraEn,
    ]);
    return toTransaction(result.rows[0] as TransaccionRow);
  }

  async attachCodiQr(id: string, input: AttachCodiQrInput): Promise<Transaction> {
    const query = `
      UPDATE public.transacciones
      SET codi_qr_id = $2,
          qr_string = $3,
          updated_at = now()
      WHERE id = $1
      RETURNING ${SELECT_COLUMNS}
    `;
    const result = await pool.query<TransaccionRow>(query, [
      id,
      input.codiQrId,
      input.qrString,
    ]);
    const row = result.rows[0];
    if (!row) {
      throw new Error("No se encontró la transacción para adjuntar el QR");
    }
    return toTransaction(row);
  }

  async markPaid(
    id: string,
    input: MarkTransactionPaidInput
  ): Promise<Transaction | null> {
    const query = `
      UPDATE public.transacciones
      SET estado = 'pagado',
          monto = $2,
          pey_transaction_id = $3,
          pagado_en = $4,
          webhook_id = $5,
          error_message = NULL,
          updated_at = now()
      WHERE id = $1 AND estado <> 'pagado'
      RETURNING ${SELECT_COLUMNS}
    `;
    const result = await pool.query<TransaccionRow>(query, [
      id,
      input.monto,
      input.peyTransactionId,
      input.pagadoEn,
      input.webhookId,
    ]);
    const row = result.rows[0];
    return row ? toTransaction(row) : null;
  }

  async markExpired(id: string): Promise<Transaction | null> {
    const query = `
      UPDATE public.transacciones
      SET estado = 'expirado',
          error_message = NULL,
          updated_at = now()
      WHERE id = $1 AND estado = 'pendiente'
      RETURNING ${SELECT_COLUMNS}
    `;
    const result = await pool.query<TransaccionRow>(query, [id]);
    const row = result.rows[0];
    return row ? toTransaction(row) : null;
  }

  async markStatus(
    id: string,
    estado: TransactionStatus,
    errorMessage: string | null = null
  ): Promise<void> {
    const query = `
      UPDATE public.transacciones
      SET estado = $2,
          error_message = $3,
          updated_at = now()
      WHERE id = $1
    `;
    await pool.query(query, [id, estado, errorMessage]);
  }

  async findById(id: string): Promise<Transaction | null> {
    const query = `
      SELECT ${SELECT_COLUMNS}
      FROM public.transacciones
      WHERE id = $1
    `;
    return this.queryOne(query, [id]);
  }

  async findByIdAndBusinessId(id: string, negocioId: string): Promise<Transaction | null> {
    const query = `
      SELECT ${SELECT_COLUMNS}
      FROM public.transacciones
      WHERE id = $1 AND negocio_id = $2
    `;
    return this.queryOne(query, [id, negocioId]);
  }

  async findByCodiQrId(codiQrId: string): Promise<Transaction | null> {
    const query = `
      SELECT ${SELECT_COLUMNS}
      FROM public.transacciones
      WHERE codi_qr_id = $1
      ORDER BY created_at DESC
      LIMIT 1
    `;
    return this.queryOne(query, [codiQrId]);
  }

  async findByPeyTransactionId(peyTransactionId: string): Promise<Transaction | null> {
    const query = `
      SELECT ${SELECT_COLUMNS}
      FROM public.transacciones
      WHERE pey_transaction_id = $1
      LIMIT 1
    `;
    return this.queryOne(query, [peyTransactionId]);
  }

  async findByWebhookId(webhookId: string): Promise<Transaction | null> {
    const query = `
      SELECT ${SELECT_COLUMNS}
      FROM public.transacciones
      WHERE webhook_id = $1
      LIMIT 1
    `;
    return this.queryOne(query, [webhookId]);
  }

  async createPaid(input: CreatePaidTransactionInput): Promise<Transaction> {
    const query = `
      INSERT INTO public.transacciones (
        negocio_id, usuario_id, colab_id, tipo, monto, concepto, estado,
        proveedor, codi_qr_id, qr_string, num_ref, pey_transaction_id,
        pagado_en, webhook_id
      )
      VALUES ($1, $2, NULL, $3, $4, $5, 'pagado', 'pey', $6, $7, $8, $9, $10, $11)
      RETURNING ${SELECT_COLUMNS}
    `;
    const result = await pool.query<TransaccionRow>(query, [
      input.negocioId,
      input.usuarioId,
      input.tipo,
      input.monto,
      input.concepto,
      input.codiQrId,
      input.qrString,
      input.numRef,
      input.peyTransactionId,
      input.pagadoEn,
      input.webhookId,
    ]);
    return toTransaction(result.rows[0] as TransaccionRow);
  }

  async listByBusinessId(negocioId: string, limit: number): Promise<Transaction[]> {
    const query = `
      SELECT ${SELECT_COLUMNS}
      FROM public.transacciones
      WHERE negocio_id = $1
      ORDER BY created_at DESC
      LIMIT $2
    `;
    const result = await pool.query<TransaccionRow>(query, [negocioId, limit]);
    return result.rows.map(toTransaction);
  }

  private async queryOne(
    query: string,
    params: unknown[]
  ): Promise<Transaction | null> {
    try {
      const result = await pool.query<TransaccionRow>(query, params);
      const row = result.rows[0];
      return row ? toTransaction(row) : null;
    } catch (error: unknown) {
      // Un id con formato no UUID no puede existir: se trata como no encontrado.
      if (getPgErrorCode(error) === "22P02") return null;
      throw error;
    }
  }
}
