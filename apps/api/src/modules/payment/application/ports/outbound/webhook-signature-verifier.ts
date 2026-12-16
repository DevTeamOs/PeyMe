/**
 * Puerto de salida para verificar la autenticidad de un webhook.
 */
export interface WebhookSignatureHeaders {
  id: string | null;
  timestamp: string | null;
  signature: string | null;
}

export interface WebhookSignatureVerifier {
  /** Lanza WebhookVerificationError si la firma no es válida. */
  verify(rawPayload: string, headers: WebhookSignatureHeaders): void;
}
