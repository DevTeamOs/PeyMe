/**
 * Controlador HTTP del webhook de Pey: verifica la firma con el body crudo,
 * parsea el evento y actualiza la transacción local.
 */
import { ValidationError } from "../../../../shared/domain/validation-error.js";
import type { WebhookSignatureVerifier } from "../../application/ports/outbound/webhook-signature-verifier.js";
import type { HandleCodiWebhookUseCase } from "../../application/use-cases/handle-codi-webhook.use-case.js";
import type { CodiPaymentReceivedPayload } from "../../application/dto/codi-webhook-payload.js";
import { WebhookVerificationError } from "../../domain/exceptions/payment.errors.js";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export class WebhookController {
  constructor(
    private readonly signatureVerifier: WebhookSignatureVerifier,
    private readonly handleCodiWebhookUseCase: HandleCodiWebhookUseCase
  ) {}

  async handle(
    rawBody: string,
    headers: { id: string | null; timestamp: string | null; signature: string | null }
  ) {
    try {
      this.signatureVerifier.verify(rawBody, headers);
    } catch (error: unknown) {
      if (error instanceof WebhookVerificationError) {
        if (error.reason === "not_configured") {
          console.error("Webhook CoDi rechazado:", error.message);
          return {
            status: 503,
            body: { message: "Webhook no configurado" },
          };
        }
        return { status: 401, body: { message: "Firma de webhook inválida" } };
      }
      throw error;
    }

    let parsed: unknown;
    try {
      parsed = rawBody.trim() ? JSON.parse(rawBody) : {};
    } catch {
      return {
        status: 400,
        body: { message: "El cuerpo del webhook debe ser JSON válido" },
      };
    }

    if (!isRecord(parsed)) {
      return {
        status: 400,
        body: { message: "El cuerpo del webhook debe ser un objeto JSON" },
      };
    }

    try {
      const result = await this.handleCodiWebhookUseCase.execute({
        payload: parsed as CodiPaymentReceivedPayload,
        webhookId: headers.id,
      });

      if (!result.handled) {
        console.warn("Webhook CoDi ignorado: no se encontró la transacción local");
      }

      return {
        status: 200,
        body: {
          received: true,
          duplicate: result.duplicate,
        },
      };
    } catch (error: unknown) {
      if (error instanceof ValidationError) {
        return { status: 400, body: { message: error.message } };
      }
      throw error;
    }
  }
}
