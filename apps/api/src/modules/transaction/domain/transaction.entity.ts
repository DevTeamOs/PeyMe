/**
 * Entidad de dominio Transaction: registro interno de un cobro en
 * public.transacciones, libre de detalles de PostgreSQL o HTTP.
 */

export const TRANSACTION_STATUSES = ["pendiente", "pagado", "expirado", "error"] as const;

export type TransactionStatus = (typeof TRANSACTION_STATUSES)[number];

export interface Transaction {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  negocioId: string;
  usuarioId: string;
  colabId: string | null;
  tipo: string;
  monto: number;
  concepto: string;
  estado: TransactionStatus;
  proveedor: string;
  codiQrId: string | null;
  qrString: string | null;
  numRef: string | null;
  peyTransactionId: string | null;
  pagadoEn: Date | null;
  expiraEn: Date | null;
  webhookId: string | null;
  errorMessage: string | null;
}
