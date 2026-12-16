// Contratos HTTP del registro interno de transacciones (public.transacciones).

export const TRANSACTION_STATUSES = ["pendiente", "pagado", "expirado", "error"] as const;

export type TransactionStatus = (typeof TRANSACTION_STATUSES)[number];

export interface TransactionResponse {
  id: string;
  negocioId: string;
  usuarioId: string;
  monto: number;
  concepto: string;
  tipo: string;
  estado: TransactionStatus;
  codiQrId: string | null;
  qrString: string | null;
  numRef: string | null;
  expiraEn: string | null;
  pagadoEn: string | null;
  createdAt: string;
}
