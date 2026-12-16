/**
 * Presenters del módulo payment: traducen la entidad Transaction a los
 * contratos HTTP compartidos, sin exponer campos internos de la DB.
 */
import type {
  ChargeResponse,
  TransactionResponse,
} from "@payme/contracts";
import type { Transaction } from "../../../../transaction/domain/transaction.entity.js";

function toIsoOrNull(value: Date | null): string | null {
  return value ? new Date(value).toISOString() : null;
}

export function toTransactionResponse(
  transaction: Transaction
): TransactionResponse {
  return {
    id: transaction.id,
    negocioId: transaction.negocioId,
    usuarioId: transaction.usuarioId,
    monto: transaction.monto,
    concepto: transaction.concepto,
    tipo: transaction.tipo,
    estado: transaction.estado,
    codiQrId: transaction.codiQrId,
    qrString: transaction.qrString,
    numRef: transaction.numRef,
    expiraEn: toIsoOrNull(transaction.expiraEn),
    pagadoEn: toIsoOrNull(transaction.pagadoEn),
    createdAt: new Date(transaction.createdAt).toISOString(),
  };
}

export function toChargeResponse(
  transaction: Transaction,
  qrImage: string | null = null
): ChargeResponse {
  return {
    ...toTransactionResponse(transaction),
    qrImage,
  };
}
