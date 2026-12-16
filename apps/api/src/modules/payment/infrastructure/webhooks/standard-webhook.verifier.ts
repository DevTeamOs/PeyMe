/**
 * Verificación de webhooks con el estándar Standard Webhooks
 * (https://www.standardwebhooks.com/), usado por Pey.
 *
 * Cabeceras: webhook-id, webhook-timestamp, webhook-signature
 * Contenido firmado: "<id>.<timestamp>.<body crudo>"
 * Firma: HMAC-SHA256 con el secreto base64 (prefijo whsec_).
 */
import { createHmac, timingSafeEqual } from "node:crypto";
import type {
  WebhookSignatureHeaders,
  WebhookSignatureVerifier,
} from "../../application/ports/outbound/webhook-signature-verifier.js";
import { WebhookVerificationError } from "../../domain/exceptions/payment.errors.js";

const DEFAULT_TOLERANCE_SECONDS = 300;

export class StandardWebhookVerifier implements WebhookSignatureVerifier {
  private readonly secretKey: Buffer;
  private readonly toleranceSeconds: number;

  constructor(secret: string, toleranceSeconds = DEFAULT_TOLERANCE_SECONDS) {
    const normalized = secret.startsWith("whsec_")
      ? secret.slice("whsec_".length)
      : secret;
    this.secretKey = normalized ? Buffer.from(normalized, "base64") : Buffer.alloc(0);
    this.toleranceSeconds = toleranceSeconds;
  }

  verify(rawPayload: string, headers: WebhookSignatureHeaders): void {
    if (this.secretKey.length === 0) {
      throw new WebhookVerificationError(
        "CODI_WEBHOOK_SECRET no está configurado",
        "not_configured"
      );
    }

    const { id, timestamp, signature } = headers;
    if (!id || !timestamp || !signature) {
      throw new WebhookVerificationError(
        "Faltan cabeceras de firma del webhook"
      );
    }

    const timestampSeconds = Number(timestamp);
    if (!Number.isInteger(timestampSeconds)) {
      throw new WebhookVerificationError("Timestamp de webhook inválido");
    }

    const nowSeconds = Math.floor(Date.now() / 1000);
    if (Math.abs(nowSeconds - timestampSeconds) > this.toleranceSeconds) {
      throw new WebhookVerificationError("Webhook expirado o con timestamp inválido");
    }

    const signedContent = `${id}.${timestamp}.${rawPayload}`;
    const expected = createHmac("sha256", this.secretKey)
      .update(signedContent)
      .digest();

    const candidates = signature
      .split(" ")
      .map((part) => part.trim())
      .filter((part) => part.length > 0);

    const matches = candidates.some((candidate) => {
      const [version, encoded] = candidate.split(",");
      if (version !== "v1" || !encoded) return false;

      const provided = Buffer.from(encoded, "base64");
      return (
        provided.length === expected.length &&
        timingSafeEqual(provided, expected)
      );
    });

    if (!matches) {
      throw new WebhookVerificationError("Firma de webhook inválida");
    }
  }
}
