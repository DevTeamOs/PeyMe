/**
 * Forma del evento codi.qr.payment_received enviado por Pey.
 * Los campos se validan en el caso de uso antes de persistir.
 */
export interface CodiPaymentReceivedPayload {
  type?: unknown;
  amount?: unknown;
  codiQrId?: unknown;
  concept?: unknown;
  datePaid?: unknown;
  numRef?: unknown;
  transactionId?: unknown;
  metadata?: unknown;
}
