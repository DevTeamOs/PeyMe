/**
 * Puerto de salida (interfaz) TransactionRepository: operaciones de
 * persistencia sobre public.transacciones sin acoplarse a PostgreSQL.
 */
import type {
  Transaction,
  TransactionStatus,
} from "../../../domain/transaction.entity.js";

export interface CreatePendingTransactionInput {
  negocioId: string;
  usuarioId: string;
  tipo: string;
  monto: number;
  concepto: string;
  numRef: string | null;
  expiraEn: Date | null;
}

export interface AttachCodiQrInput {
  codiQrId: string;
  qrString: string;
}

export interface MarkTransactionPaidInput {
  peyTransactionId: string;
  pagadoEn: Date;
  webhookId: string | null;
  monto: number;
}

export interface CreatePaidTransactionInput {
  negocioId: string;
  usuarioId: string;
  tipo: string;
  monto: number;
  concepto: string;
  codiQrId: string | null;
  qrString: string | null;
  numRef: string | null;
  peyTransactionId: string;
  pagadoEn: Date;
  webhookId: string | null;
}

export interface TransactionRepository {
  createPending(input: CreatePendingTransactionInput): Promise<Transaction>;
  attachCodiQr(id: string, input: AttachCodiQrInput): Promise<Transaction>;
  markPaid(id: string, input: MarkTransactionPaidInput): Promise<Transaction>;
  markStatus(id: string, estado: TransactionStatus, errorMessage?: string | null): Promise<void>;
  findById(id: string): Promise<Transaction | null>;
  findByIdAndBusinessId(id: string, negocioId: string): Promise<Transaction | null>;
  findByCodiQrId(codiQrId: string): Promise<Transaction | null>;
  findByPeyTransactionId(peyTransactionId: string): Promise<Transaction | null>;
  findByWebhookId(webhookId: string): Promise<Transaction | null>;
  createPaid(input: CreatePaidTransactionInput): Promise<Transaction>;
  listByBusinessId(negocioId: string, limit: number): Promise<Transaction[]>;
}
