// Contratos HTTP de cobros CoDi (QR de Pey) compartidos entre web y api.

import type {
  TransactionResponse,
  TransactionStatus,
} from "../transaction/transaction.contracts.js";

/** Campos que envía el front al presionar "Cobrar". */
export interface CreateChargeRequest {
  /** Monto en MXN, mayor a 0 y con máximo 2 decimales. */
  monto: number;
  /** Concepto visible para quien paga (máximo 40 caracteres). */
  concepto: string;
  /** Segundos de vigencia del QR: 0 (sin expiración) o mínimo 360. Default 600. */
  expiracion?: number;
}

/** Respuesta al crear o consultar un cobro CoDi. */
export interface ChargeResponse extends TransactionResponse {
  /** PNG en base64 devuelto por Pey al crear el QR; no se persiste en la DB. */
  qrImage: string | null;
}

export type ChargeStatusResponse = ChargeResponse;

export type ChargeStatus = TransactionStatus;
