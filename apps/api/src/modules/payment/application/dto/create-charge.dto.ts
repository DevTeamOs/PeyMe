// DTO de entrada/salida del caso de uso de creación de cobro CoDi.
import type { Transaction } from "../../../transaction/domain/transaction.entity.js";

export interface CreateChargeCommand {
  usuarioId: string;
  negocioId: string;
  monto: unknown;
  concepto: unknown;
  expiracion?: unknown;
}

export interface CreateChargeResult {
  transaction: Transaction;
  qrImage: string | null;
}
